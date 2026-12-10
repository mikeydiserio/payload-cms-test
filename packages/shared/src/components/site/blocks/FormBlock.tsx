'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import styled from 'styled-components';
import { isSafeRedirectUrl } from '../../../lib/shared/index';
import {
  Alert,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  FormField,
  HelperText,
  InlineText,
  Input,
  Label,
  NativeSelect,
  Textarea,
  isInlineFieldVisible,
  useInlineEdit,
} from '../../ui/index';
import type { PublicForm } from '../../../lib/payload/forms';
import { captureUtmParams } from '../../../lib/site/utm';

const FormStack = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const HoneypotWrap = styled.div`
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
`;

export interface FormBlockProps {
  /** Resolved on the server from the Payload form-builder document. */
  form: PublicForm | null;
  heading?: string;
}

function defaultValues(form: PublicForm | null) {
  return Object.fromEntries(
    (form?.fields ?? []).filter((field) => field.defaultValue !== undefined)
      .map((field) => [field.name, field.defaultValue])
  );
}

/** Payload validation errors: `{ errors: [{ message, data: { errors: [{ path, message }] } }] }`. */
function readFieldErrors(body: unknown): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  const errors = (body as { errors?: Array<{ data?: { errors?: Array<{ path?: string; message?: string }> } }> })?.errors;
  for (const error of errors ?? []) {
    for (const item of error.data?.errors ?? []) {
      if (item.path && item.message) (out[item.path] ??= []).push(item.message);
    }
  }
  return out;
}

export function FormBlock(props: FormBlockProps) {
  return <FormBlockInstance key={props.form?.id ?? 'missing'} {...props} />;
}

function FormBlockInstance({ form, heading }: FormBlockProps) {
  const inlineEdit = useInlineEdit();
  const [values, setValues] = useState<Record<string, unknown>>(() => defaultValues(form));
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const submission = useRef<AbortController | null>(null);

  useEffect(() => () => submission.current?.abort(), []);

  useEffect(() => {
    captureUtmParams();
  }, []);

  async function handleSubmit(e: FormEvent): Promise<void> {
    e.preventDefault();
    if (!form || submitting) return;

    // Honeypot filled: a bot. Pretend success and store nothing.
    if (form.honeypotEnabled && honeypot) {
      setStatusMessage(form.successMessage);
      return;
    }

    const controller = new AbortController();
    submission.current = controller;
    setSubmitting(true);
    setFieldErrors({});
    setStatusMessage(null);
    setErrorMessage(null);

    try {
      const utmParams = captureUtmParams();
      const submissionData = [
        ...form.fields
          .filter((field) => field.type !== 'message')
          .map((field) => ({ field: field.name, value: String(values[field.name] ?? '') })),
        ...Object.entries(utmParams ?? {}).map(([key, value]) => ({ field: key, value: String(value) })),
        { field: '_sourcePath', value: window.location.pathname },
      ];

      const res = await fetch('/api/form-submissions', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(15_000)]),
        body: JSON.stringify({ form: form.id, submissionData }),
      });

      if (controller.signal.aborted) return;

      if (res.ok) {
        setStatusMessage(form.successMessage);
        setValues(defaultValues(form));
        setHoneypot('');
        if (form.redirectUrl && isSafeRedirectUrl(form.redirectUrl)) {
          window.location.href = form.redirectUrl;
        }
        return;
      }

      if (res.status === 429) {
        setErrorMessage('Too many submissions from your network. Please wait a few minutes and try again.');
        return;
      }

      const details = readFieldErrors(await res.json().catch(() => null));
      if (Object.keys(details).length > 0) {
        setErrorMessage('Please fix the highlighted fields.');
        setFieldErrors(details);
      } else {
        setErrorMessage('Submission failed');
      }
    } catch (err) {
      if (controller.signal.aborted) return;
      setErrorMessage(err instanceof Error ? err.message : 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  }

  if (!form) {
    return <Alert $variant="destructive">This form could not be loaded.</Alert>;
  }

  const isEditingHeading = Boolean(inlineEdit?.enabled && inlineEdit.activeField === 'heading');
  const displayTitle = isEditingHeading ? (heading ?? '') : (heading || form.name);
  const showHeading = isInlineFieldVisible(inlineEdit, 'heading', Boolean(displayTitle));
  const description = form.description;

  return (
    <Card>
      {showHeading || description ? (
        <CardHeader>
          {showHeading ? (
            <CardTitle>
              <InlineText field="heading" value={displayTitle} label="Section heading" />
            </CardTitle>
          ) : null}
          {description ? <CardDescription>{description}</CardDescription> : null}
        </CardHeader>
      ) : null}
      <CardContent style={{ paddingTop: showHeading || description ? 0 : 20 }}>
        <FormStack onSubmit={handleSubmit}>
          {statusMessage ? <Alert $variant="success">{statusMessage}</Alert> : null}
          {errorMessage ? <Alert $variant="destructive">{errorMessage}</Alert> : null}

          {form.honeypotEnabled ? (
            <HoneypotWrap aria-hidden="true">
              <label htmlFor={`hp-${form.slug}`}>Leave empty</label>
              <input
                id={`hp-${form.slug}`}
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </HoneypotWrap>
          ) : null}

          {form.fields.map((field) => {
            const val = values[field.name];
            const errMsg = fieldErrors[field.name]?.[0];

            if (field.type === 'message') {
              return <HelperText key={field.id}>{field.text}</HelperText>;
            }

            if (field.type === 'checkbox') {
              return (
                <FormField key={field.id}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Checkbox
                      id={`fld-${field.id}`}
                      required={field.required}
                      checked={val === true || val === 'true'}
                      onCheckedChange={(checked) =>
                        setValues((prev) => ({ ...prev, [field.name]: checked }))
                      }
                    />
                    <Label htmlFor={`fld-${field.id}`}>
                      {field.label}
                      {field.required ? ' *' : ''}
                    </Label>
                  </div>
                  {errMsg ? <HelperText $error>{errMsg}</HelperText> : null}
                </FormField>
              );
            }

            if (field.type === 'textarea') {
              return (
                <FormField key={field.id}>
                  <Label htmlFor={`fld-${field.id}`}>
                    {field.label}
                    {field.required ? ' *' : ''}
                  </Label>
                  <Textarea
                    maxLength={2000}
                    id={`fld-${field.id}`}
                    required={field.required}
                    placeholder={field.placeholder}
                    $hasError={Boolean(errMsg)}
                    value={String(val ?? '')}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                  />
                  {errMsg ? <HelperText $error>{errMsg}</HelperText> : null}
                </FormField>
              );
            }

            if (field.type === 'select') {
              return (
                <FormField key={field.id}>
                  <Label htmlFor={`fld-${field.id}`}>
                    {field.label}
                    {field.required ? ' *' : ''}
                  </Label>
                  <NativeSelect
                    id={`fld-${field.id}`}
                    required={field.required}
                    $hasError={Boolean(errMsg)}
                    value={String(val ?? '')}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                  >
                    <option value="">{field.placeholder || 'Select an option...'}</option>
                    {(field.options ?? []).map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </NativeSelect>
                  {errMsg ? <HelperText $error>{errMsg}</HelperText> : null}
                </FormField>
              );
            }

            return (
              <FormField key={field.id}>
                <Label htmlFor={`fld-${field.id}`}>
                  {field.label}
                  {field.required ? ' *' : ''}
                </Label>
                <Input
                  id={`fld-${field.id}`}
                  type={field.type}
                  required={field.required}
                  placeholder={field.placeholder}
                  $hasError={Boolean(errMsg)}
                  value={String(val ?? '')}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                  }
                />
                {errMsg ? <HelperText $error>{errMsg}</HelperText> : null}
              </FormField>
            );
          })}

          <div>
            <Button type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : form.submitLabel}
            </Button>
          </div>
        </FormStack>
      </CardContent>
    </Card>
  );
}
