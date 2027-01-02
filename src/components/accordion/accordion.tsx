import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { ChevronIcon, MinusIcon, PlusIcon } from '../../utils/icons';
import './accordion.css';

export type AccordionItem = { value: string; title: ReactNode; content: ReactNode; meta?: ReactNode; icon?: ReactNode; disabled?: boolean };

export type AccordionProps = {
  items: AccordionItem[];
  /** `joined` is one card with dividers, `separate` gives each item its own tinted block, `plain` sits directly on the page. */
  variant?: 'joined' | 'separate' | 'plain';
  size?: 'sm' | 'md';
  /** Which side the open indicator sits on. */
  side?: 'start' | 'end';
  indicator?: 'chevron' | 'plus';
  /** Let more than one panel stay open. */
  multiple?: boolean;
  /** Heading element around each trigger. Match the page outline. */
  headingLevel?: 'h2' | 'h3' | 'h4';
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  className?: string;
};

export function Accordion({ items, variant = 'joined', size = 'md', side = 'end', indicator = 'chevron', multiple = false, headingLevel: Heading = 'h3', value, defaultValue, onValueChange, className }: AccordionProps) {
  return (
    <BaseAccordion.Root
      className={cx('ds-accordion ds-text-body', className)}
      data-variant={variant}
      data-size={size}
      data-side={side}
      data-indicator={indicator}
      multiple={multiple}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(next.map(String))}
    >
      {items.map((item) => (
        <BaseAccordion.Item key={item.value} value={item.value} disabled={item.disabled} className="ds-accordion-item">
          <BaseAccordion.Header className="ds-accordion-header" render={<Heading />}>
            <BaseAccordion.Trigger className="ds-accordion-trigger ds-focusable ds-text-label">
              {item.icon && <span className="ds-accordion-lead" aria-hidden="true">{item.icon}</span>}
              <span className="ds-accordion-title">{item.title}</span>
              {item.meta && <span className="ds-accordion-meta">{item.meta}</span>}
              {indicator === 'plus' ? (
                <span className="ds-accordion-mark" aria-hidden="true"><PlusIcon className="ds-icon ds-accordion-plus" /><MinusIcon className="ds-icon ds-accordion-minus" /></span>
              ) : <ChevronIcon className="ds-icon ds-accordion-icon" />}
            </BaseAccordion.Trigger>
          </BaseAccordion.Header>
          <BaseAccordion.Panel className="ds-accordion-panel">
            <div className="ds-accordion-content">{item.content}</div>
          </BaseAccordion.Panel>
        </BaseAccordion.Item>
      ))}
    </BaseAccordion.Root>
  );
}
