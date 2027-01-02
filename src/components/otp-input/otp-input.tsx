import { Field } from '@base-ui/react/field';
import { OTPField } from '@base-ui/react/otp-field';
import { Fragment, useId, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import '../input/input.css';
import './otp-input.css';

export type OTPInputProps = {
  /** Names the code, such as "Verification code". */
  label: ReactNode;
  /** Number of characters. */
  length?: number;
  /** Draws a dash in the middle, which helps people read a six-digit code back. */
  separator?: boolean;
  /** `alphanumeric` for recovery codes; letters are upper-cased. */
  type?: 'numeric' | 'alphanumeric';
  size?: 'sm' | 'md';
  /** Hides the characters. Only for a PIN the person chose. */
  mask?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Runs when every box is filled: verify here. */
  onComplete?: (value: string) => void;
  description?: ReactNode;
  /** Marks the code wrong and replaces the description. */
  error?: ReactNode;
  disabled?: boolean;
  /** Use while checking the code, so the boxes stay readable. */
  readOnly?: boolean;
  name?: string;
  className?: string;
};

export function OTPInput({ label, length = 6, separator = length === 6, type = 'numeric', size = 'md', mask, value, defaultValue, onValueChange, onComplete, description, error, disabled, readOnly, name, className }: OTPInputProps) {
  const id = useId();
  return (
    <Field.Root className={cx('ds-field ds-otp', className)} invalid={Boolean(error)} disabled={disabled} name={name}>
      <Field.Label className="ds-field-label ds-text-label" htmlFor={id}>{label}</Field.Label>
      <OTPField.Root
        id={id}
        className="ds-otp-group"
        data-size={size}
        length={length}
        mask={mask}
        validationType={type}
        normalizeValue={type === 'alphanumeric' ? (next) => next.toUpperCase() : undefined}
        value={value}
        defaultValue={defaultValue}
        readOnly={readOnly}
        onValueChange={(next) => onValueChange?.(next)}
        onValueComplete={(next) => onComplete?.(next)}
      >
        {Array.from({ length }, (_, i) => (
          <Fragment key={i}>
            {separator && i === Math.ceil(length / 2) && <OTPField.Separator className="ds-otp-separator" />}
            <OTPField.Input className="ds-otp-slot" aria-label={i === 0 ? undefined : `Character ${i + 1} of ${length}`} />
          </Fragment>
        ))}
      </OTPField.Root>
      {!error && description && <Field.Description className="ds-field-description ds-text-body">{description}</Field.Description>}
      {error && <Field.Error match className="ds-field-error ds-text-body">{error}</Field.Error>}
    </Field.Root>
  );
}
