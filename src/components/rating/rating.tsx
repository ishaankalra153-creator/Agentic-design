import { useId, useState } from 'react';
import { cx } from '../../utils/cx';
import { StarIcon } from '../../utils/icons';
import './rating.css';

export type RatingProps = {
  /** Names the score, for example "Cleanliness". */
  label: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  /** Shows a score that cannot be changed. Halves and decimals are rounded for the stars. */
  readOnly?: boolean;
  className?: string;
};

export function Rating({ label, value, defaultValue = 0, onValueChange, max = 5, readOnly, className }: RatingProps) {
  const name = useId();
  const [own, setOwn] = useState(defaultValue);
  const current = value ?? own;
  const stars = Array.from({ length: max }, (_, i) => i + 1);
  const star = (n: number) => <span className="ds-rating-star" data-on={n <= Math.round(current) || undefined}><StarIcon variant={n <= Math.round(current) ? 'solid' : 'outline'} /></span>;
  if (readOnly) {
    return (
      <span className={cx('ds-rating', className)} role="img" aria-label={`${label}: ${current} out of ${max}`}>
        {stars.map((n) => <span key={n} aria-hidden="true">{star(n)}</span>)}
      </span>
    );
  }
  return (
    <fieldset className={cx('ds-rating', className)}>
      <legend className="ds-text-label">{label}</legend>
      {stars.map((n) => (
        <label key={n}>
          <input type="radio" name={name} value={n} checked={current === n} onChange={() => { setOwn(n); onValueChange?.(n); }} aria-label={`${n} out of ${max}`} />
          {star(n)}
        </label>
      ))}
    </fieldset>
  );
}
