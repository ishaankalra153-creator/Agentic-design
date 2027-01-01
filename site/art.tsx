/** Drawings for the docs site. Decorative: every one is hidden from assistive technology. */
const plate = (y: number) => `M360 ${y - 70}L540 ${y}L360 ${y + 70}L180 ${y}Z`;

export function Blueprint() {
  const tiers = [
    { y: 112, name: 'component', sample: '--ds-button-primary-bg-rest' },
    { y: 202, name: 'semantic', sample: '--ds-color-bg-primary-rest' },
    { y: 292, name: 'primitive', sample: '--ds-ref-color-blue-600' },
  ];
  return (
    <figure className="blueprint" aria-hidden="true">
      <svg viewBox="0 0 900 430">
        <defs>
          <pattern id="bp-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" className="bp-grid" />
          </pattern>
        </defs>
        <rect width="900" height="430" fill="url(#bp-grid)" />
        <g className="bp-guide">
          <path d="M180 30V398M360 20V398M540 30V398" />
          <path d="M60 112H840M60 202H840M60 292H840" />
        </g>
        {[...tiers].reverse().map((tier) => (
          <g key={tier.name} className={`bp-plate bp-${tier.name}`}>
            <path d={`M180 ${tier.y}v14L360 ${tier.y + 84}L540 ${tier.y + 14}v-14L360 ${tier.y + 70}Z`} className="bp-edge" />
            <path d={plate(tier.y)} className="bp-face" />
          </g>
        ))}
        {tiers.map((tier) => (
          <g key={tier.name}>
            <path d={`M540 ${tier.y}H590`} className="bp-lead" />
            <circle cx="540" cy={tier.y} r="3.5" className="bp-node" />
            <text x="600" y={tier.y - 6} className="bp-title">{tier.name}</text>
            <text x="600" y={tier.y + 14} className="bp-note">{tier.sample}</text>
          </g>
        ))}
        <g className="bp-dim">
          <path d="M130 112V292M124 112h12M124 202h12M124 292h12" />
          <text x="118" y="161" transform="rotate(-90 118 161)" textAnchor="middle">refers to ↓</text>
          <path d="M180 412H540M180 406v12M540 406v12" />
          <text x="360" y="404" textAnchor="middle">one source of truth</text>
        </g>
      </svg>
    </figure>
  );
}

const Terminal = ({ text, mark }: { text: string; mark: string }) => (
  <span className="art-chip">
    {text} <span className="art-mark">{mark}</span>
    <span className="art-caret" />
  </span>
);

export const cardArt = {
  install: <Terminal text="npm install" mark="agentic-design" />,
  how: (
    <span className="art-flow">
      <span className="art-chip">primitive</span>
      <span className="art-chip">semantic</span>
      <span className="art-chip art-strong">component</span>
    </span>
  ),
  agents: <Terminal text="GET /llms.txt" mark="200" />,
  color: (
    <span className="art-ramp">
      {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((step) => (
        <i key={step} style={{ background: `var(--ds-ref-color-blue-${step})` }} />
      ))}
    </span>
  ),
};
