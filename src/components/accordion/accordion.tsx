import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { ChevronIcon } from '../../utils/icons';
import './accordion.css';

export type AccordionItem = { value: string; title: ReactNode; content: ReactNode; meta?: ReactNode; disabled?: boolean };

export type AccordionProps = {
  items: AccordionItem[];
  /** Let more than one panel stay open. */
  multiple?: boolean;
  /** Heading element around each trigger. Match the page outline. */
  headingLevel?: 'h2' | 'h3' | 'h4';
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  className?: string;
};

export function Accordion({ items, multiple = false, headingLevel: Heading = 'h3', value, defaultValue, onValueChange, className }: AccordionProps) {
  return (
    <BaseAccordion.Root
      className={cx('ds-accordion ds-text-body', className)}
      multiple={multiple}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(next.map(String))}
    >
      {items.map((item) => (
        <BaseAccordion.Item key={item.value} value={item.value} disabled={item.disabled} className="ds-accordion-item">
          <BaseAccordion.Header className="ds-accordion-header" render={<Heading />}>
            <BaseAccordion.Trigger className="ds-accordion-trigger ds-focusable ds-text-label">
              <span className="ds-accordion-title">{item.title}</span>
              {item.meta && <span className="ds-accordion-meta">{item.meta}</span>}
              <ChevronIcon className="ds-icon ds-accordion-icon" />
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
