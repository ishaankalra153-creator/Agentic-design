# Chart

Stacked bars or lines with a tooltip, totals and a hidden data table.

<!-- playground: chart -->

## When to use

- Volumes over time split into parts
- Comparing two to five trends

## When not to use

- One number: show the number
- More than five categories: group the rest as "Other"

## Examples

### Stacked bars

Hover, tap or use the arrow keys to read a day.

<!-- example: chart/requests -->

### Lines with a range switch

The app owns the period and passes new data.

<!-- example: chart/trend -->

## Import

```tsx
import { Chart } from '../src';
import type { ChartProps, ChartSeries, ChartDatum } from '../src';
```

## Anatomy

```
figure: caption
├─ plot: gridlines, axis labels, marks, tooltip
├─ legend with totals
└─ table (screen readers)
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Chart | `title` | `string`, required | Names the chart |
| Chart | `data` | `ChartDatum[]`, required | `{ label, values }` |
| Chart | `series` | `ChartSeries[]`, required | Up to five |
| Chart | `type` | `'bars' \| 'lines'` (`'bars'`) |  |
| Chart | `legend` | `boolean` (`true`) |  |
| Chart | `format` | `(n) => string` | Compact numbers by default |
| Chart | `height` | `number` (`220`) | Pixels |
| Chart | `loading` | `boolean` |  |
| Chart | `empty` | `ReactNode` |  |
| Chart | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Left, Right | Reads the previous or next point |
| Home, End | First or last point |
| Escape | Hides the tooltip |

## Accessibility

- The same data is in a table for screen readers.
- Series colours were checked for colour-blind separation in both themes; the legend and tooltip also name them.

## Styling hooks

Classes `ds-chart`, `ds-chart-plot`, `ds-chart-legend`, `ds-chart-tooltip`.

## Gotchas

- Series beyond the fifth are not drawn.
- Negative values are drawn as zero.
- The x axis is evenly spaced; fill missing dates with zeros.

## Rules

- `rule/chart-order`: Keep series in the same order everywhere, so a colour always means the same thing.
