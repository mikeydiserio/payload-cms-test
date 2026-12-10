'use client';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import * as SelectPrimitive from '@radix-ui/react-select';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { Check, ChevronDown, X } from 'lucide-react';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const slideUp = keyframes`
  from { opacity: 0; transform: translate(-50%, -48%) scale(0.97); }
  to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
`;

const slideRight = keyframes`
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
`;

// ---- Dialog ----
export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

const DialogOverlayStyled = styled(DialogPrimitive.Overlay)`
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(9, 9, 11, 0.55);
  backdrop-filter: blur(2px);
  animation: ${fadeIn} 140ms ease-out;
`;

const DialogContentStyled = styled(DialogPrimitive.Content)<{ $maxWidth?: string }>`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 51;
  width: calc(100vw - 32px);
  max-width: ${({ $maxWidth = '560px' }) => $maxWidth};
  max-height: 85vh;
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  padding: 24px;
  animation: ${slideUp} 150ms ease-out;
`;

const CloseIconButton = styled(DialogPrimitive.Close)`
  position: absolute;
  top: 14px;
  right: 14px;
  width: 28px;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.radii.md};
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.mutedForeground};
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceMuted};
    color: ${({ theme }) => theme.colors.foreground};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }
`;

export const DialogTitle = styled(DialogPrimitive.Title)`
  margin: 0 0 6px;
  font-size: 16px;
  font-weight: 600;
`;

export const DialogDescription = styled(DialogPrimitive.Description)`
  margin: 0 0 16px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;

function isInsideRadixPopper(target: EventTarget | null): boolean {
  return target instanceof Element && target.closest('[data-radix-popper-content-wrapper]') !== null;
}

export interface DialogContentProps
  extends ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  maxWidth?: string;
  container?: HTMLElement | null;
}

export const DialogContent = forwardRef<
  ComponentRef<typeof DialogPrimitive.Content>,
  DialogContentProps
>(function DialogContent(
  { children, maxWidth, container, onPointerDownOutside, onInteractOutside, ...props },
  ref
) {
  return (
    <DialogPrimitive.Portal container={container}>
      <DialogOverlayStyled />
      <DialogContentStyled
        ref={ref}
        $maxWidth={maxWidth}
        onPointerDownOutside={(event) => {
          if (isInsideRadixPopper(event.target)) {
            event.preventDefault();
          }
          onPointerDownOutside?.(event);
        }}
        onInteractOutside={(event) => {
          if (isInsideRadixPopper(event.target)) {
            event.preventDefault();
          }
          onInteractOutside?.(event);
        }}
        {...props}
      >
        {children}
        <CloseIconButton aria-label="Close">
          <X size={16} aria-hidden="true" />
        </CloseIconButton>
      </DialogContentStyled>
    </DialogPrimitive.Portal>
  );
});

// ---- Sheet (Right Slide-Over Drawer) ----
export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;

const SheetContentStyled = styled(DialogPrimitive.Content)<{ $width?: string }>`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 51;
  width: 100vw;
  max-width: ${({ $width = '460px' }) => $width};
  background: ${({ theme }) => theme.colors.surface};
  border-left: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  padding: 24px;
  overflow-y: auto;
  animation: ${slideRight} 180ms ease-out;
`;

export interface SheetContentProps
  extends ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  width?: string;
  container?: HTMLElement | null;
}

export const SheetContent = forwardRef<
  ComponentRef<typeof DialogPrimitive.Content>,
  SheetContentProps
>(function SheetContent(
  { children, width, container, onPointerDownOutside, onInteractOutside, ...props },
  ref
) {
  return (
    <DialogPrimitive.Portal container={container}>
      <DialogOverlayStyled />
      <SheetContentStyled
        ref={ref}
        $width={width}
        onPointerDownOutside={(event) => {
          if (isInsideRadixPopper(event.target)) {
            event.preventDefault();
          }
          onPointerDownOutside?.(event);
        }}
        onInteractOutside={(event) => {
          if (isInsideRadixPopper(event.target)) {
            event.preventDefault();
          }
          onInteractOutside?.(event);
        }}
        {...props}
      >
        {children}
        <CloseIconButton aria-label="Close">
          <X size={16} aria-hidden="true" />
        </CloseIconButton>
      </SheetContentStyled>
    </DialogPrimitive.Portal>
  );
});

// ---- Tabs ----
export const Tabs = TabsPrimitive.Root;

export const TabsList = styled(TabsPrimitive.List)`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  background: ${({ theme }) => theme.colors.surfaceMuted};
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

export const TabsTrigger = styled(TabsPrimitive.Trigger)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.mutedForeground};
  background: transparent;
  border: none;
  border-radius: ${({ theme }) => theme.radii.sm};
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease;

  &[data-state='active'] {
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.foreground};
    box-shadow: ${({ theme }) => theme.shadows.sm};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }
`;

export const TabsContent = styled(TabsPrimitive.Content)`
  margin-top: 16px;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }
`;

// ---- Switch ----
const SwitchRootStyled = styled(SwitchPrimitive.Root)`
  width: 40px;
  height: 22px;
  background: ${({ theme }) => theme.colors.borderStrong};
  border-radius: 9999px;
  position: relative;
  border: none;
  padding: 0;
  cursor: pointer;
  transition: background-color 150ms ease;

  &[data-state='checked'] {
    background: ${({ theme }) => theme.colors.primary};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const SwitchThumbStyled = styled(SwitchPrimitive.Thumb)`
  display: block;
  width: 18px;
  height: 18px;
  background: ${({ theme }) => theme.colors.background};
  border-radius: 9999px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  transition: transform 150ms ease;
  transform: translateX(2px);

  &[data-state='checked'] {
    transform: translateX(20px);
  }
`;

export type SwitchProps = ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>;

export const Switch = forwardRef<ComponentRef<typeof SwitchPrimitive.Root>, SwitchProps>(
  function Switch(props, ref) {
    return (
      <SwitchRootStyled ref={ref} {...props}>
        <SwitchThumbStyled />
      </SwitchRootStyled>
    );
  }
);

// ---- Checkbox ----
const CheckboxRootStyled = styled(CheckboxPrimitive.Root)`
  width: 18px;
  height: 18px;
  border-radius: 4px;
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.surface};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;

  &[data-state='checked'] {
    background: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primaryForeground};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export interface CheckboxProps
  extends Omit<ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>, 'onCheckedChange'> {
  onCheckedChange?: (checked: boolean) => void;
}

export const Checkbox = forwardRef<ComponentRef<typeof CheckboxPrimitive.Root>, CheckboxProps>(
  function Checkbox({ onCheckedChange, ...props }, ref) {
    return (
      <CheckboxRootStyled
        ref={ref}
        onCheckedChange={onCheckedChange ? (val) => onCheckedChange(val === true) : undefined}
        {...props}
      >
        <CheckboxPrimitive.Indicator>
          <Check size={12} strokeWidth={3} aria-hidden="true" />
        </CheckboxPrimitive.Indicator>
      </CheckboxRootStyled>
    );
  }
);

// ---- DropdownMenu ----
export const DropdownMenu = DropdownMenuPrimitive.Root;
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

const DropdownMenuContentStyled = styled(DropdownMenuPrimitive.Content)`
  min-width: 180px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ theme }) => theme.shadows.md};
  padding: 4px;
  z-index: 60;
`;

export type DropdownMenuContentProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Content
> & {
  container?: HTMLElement | null;
};

export const DropdownMenuContent = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.Content>,
  DropdownMenuContentProps
>(function DropdownMenuContent({ sideOffset = 4, container, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.Portal container={container}>
      <DropdownMenuContentStyled ref={ref} sideOffset={sideOffset} {...props} />
    </DropdownMenuPrimitive.Portal>
  );
});

export const DropdownMenuItem = styled(DropdownMenuPrimitive.Item)<{ $destructive?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  font-size: 13px;
  border-radius: ${({ theme }) => theme.radii.sm};
  cursor: pointer;
  outline: none;
  color: ${({ theme, $destructive }) =>
    $destructive ? theme.colors.destructive : theme.colors.foreground};

  &[data-highlighted] {
    background: ${({ theme }) => theme.colors.surfaceMuted};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: -2px;
  }
`;

// ---- Select (Radix) ----
export const Select = SelectPrimitive.Root;
export const SelectValue = SelectPrimitive.Value;

const SelectTriggerStyled = styled(SelectPrimitive.Trigger)`
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  height: 36px;
  padding: 0 12px;
  font-size: 13px;
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.foreground};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radii.md};
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const SelectContentStyled = styled(SelectPrimitive.Content)`
  z-index: 60;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ theme }) => theme.shadows.md};
  overflow: hidden;
`;

const SelectItemStyled = styled(SelectPrimitive.Item)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 12px;
  font-size: 13px;
  cursor: pointer;
  outline: none;

  &[data-highlighted] {
    background: ${({ theme }) => theme.colors.surfaceMuted};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: -2px;
  }
`;

export type SelectTriggerProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>;

export const SelectTrigger = forwardRef<
  ComponentRef<typeof SelectPrimitive.Trigger>,
  SelectTriggerProps
>(function SelectTrigger({ children, ...props }, ref) {
  return (
    <SelectTriggerStyled ref={ref} {...props}>
      {children}
      <SelectPrimitive.Icon>
        <ChevronDown size={14} aria-hidden="true" />
      </SelectPrimitive.Icon>
    </SelectTriggerStyled>
  );
});

export type SelectContentProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Content> & {
  container?: HTMLElement | null;
};

export const SelectContent = forwardRef<
  ComponentRef<typeof SelectPrimitive.Content>,
  SelectContentProps
>(function SelectContent(
  { children, position = 'popper', sideOffset = 4, container, ...props },
  ref
) {
  return (
    <SelectPrimitive.Portal container={container}>
      <SelectContentStyled ref={ref} position={position} sideOffset={sideOffset} {...props}>
        <SelectPrimitive.Viewport style={{ padding: 4 }}>{children}</SelectPrimitive.Viewport>
      </SelectContentStyled>
    </SelectPrimitive.Portal>
  );
});

export type SelectItemProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Item>;

export const SelectItem = forwardRef<ComponentRef<typeof SelectPrimitive.Item>, SelectItemProps>(
  function SelectItem({ children, ...props }, ref) {
    return (
      <SelectItemStyled ref={ref} {...props}>
        <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
        <SelectPrimitive.ItemIndicator>
          <Check size={13} aria-hidden="true" />
        </SelectPrimitive.ItemIndicator>
      </SelectItemStyled>
    );
  }
);

// ---- Popover & Tooltip ----
export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;

const PopoverContentStyled = styled(PopoverPrimitive.Content)`
  z-index: 60;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ theme }) => theme.shadows.md};
  padding: 12px;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ring};
    outline-offset: 2px;
  }
`;

export type PopoverContentProps = ComponentPropsWithoutRef<typeof PopoverPrimitive.Content> & {
  container?: HTMLElement | null;
};

export const PopoverContent = forwardRef<
  ComponentRef<typeof PopoverPrimitive.Content>,
  PopoverContentProps
>(function PopoverContent({ sideOffset = 4, container, ...props }, ref) {
  return (
    <PopoverPrimitive.Portal container={container}>
      <PopoverContentStyled ref={ref} sideOffset={sideOffset} {...props} />
    </PopoverPrimitive.Portal>
  );
});

export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

const TooltipContentStyled = styled(TooltipPrimitive.Content)`
  z-index: 70;
  padding: 5px 9px;
  font-size: 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.primaryForeground};
`;

export type TooltipContentProps = ComponentPropsWithoutRef<typeof TooltipPrimitive.Content> & {
  container?: HTMLElement | null;
};

export const TooltipContent = forwardRef<
  ComponentRef<typeof TooltipPrimitive.Content>,
  TooltipContentProps
>(function TooltipContent({ sideOffset = 4, container, ...props }, ref) {
  return (
    <TooltipPrimitive.Portal container={container}>
      <TooltipContentStyled ref={ref} sideOffset={sideOffset} {...props} />
    </TooltipPrimitive.Portal>
  );
});
