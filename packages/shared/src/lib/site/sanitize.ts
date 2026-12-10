import DOMPurify from 'isomorphic-dompurify';

let hooksRegistered = false;

function ensureSanitizeHooks(): void {
  if (hooksRegistered) return;
  hooksRegistered = true;
  // DOMPurify makes an exception for data URIs on media elements.
  DOMPurify.addHook('uponSanitizeAttribute', (_node, attribute) => {
    if (['src', 'href', 'poster'].includes(attribute.attrName) &&
        /^data:/i.test(attribute.attrValue.replace(/\s/g, ''))) {
      attribute.keepAttr = false;
    }
  });
  DOMPurify.addHook('afterSanitizeAttributes', (node) => {
    if (node.tagName === 'A') {
      const target = node.getAttribute('target');
      if (target?.toLowerCase() === '_blank') {
        node.setAttribute('rel', 'noopener noreferrer');
      }
    }
  });
}

export function sanitizeHtml(dirty: string): string {
  ensureSanitizeHooks();
  return DOMPurify.sanitize(dirty, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ['form', 'input', 'textarea', 'select', 'button', 'style', 'iframe', 'object', 'embed'],
    FORBID_ATTR: ['style', 'formaction', 'srcset', 'ping'],
    // Safe absolute schemes or a relative reference without a leading scheme.
    ALLOWED_URI_REGEXP: /^(?:(?:https?:\/\/|mailto:|tel:)[^\\]*|(?!(?:[a-z][a-z\d+.-]*:|\/\/|\\))[^\\]*)$/i,
    ADD_ATTR: ['target', 'rel'],
  });
}
