/**
 * Illustrated stand-ins for listing photography, drawn in SVG so the patterns need no
 * image hosting or licences. Replace <Scene> with your own <img> when you have photos.
 * The colours are picture content, like pixels in a photo, so they are not theme tokens.
 */
import { useId } from 'react';

export type Place = 'coast' | 'cabin' | 'city' | 'vineyard' | 'surf' | 'loft' | 'barn' | 'lake';
export type View = 'outside' | 'living' | 'bedroom' | 'kitchen' | 'terrace';

const skies: Record<Place, [string, string]> = {
  coast: ['#8fc3ea', '#e9f3f6'], cabin: ['#9db8c4', '#e7ddcf'], city: ['#f2b88f', '#fbe6c9'], vineyard: ['#f4c787', '#fcefd3'],
  surf: ['#7fcbd6', '#e6f6ee'], loft: ['#a9c8e8', '#f1ece2'], barn: ['#e9b977', '#f8e8c6'], lake: ['#a6b9dc', '#f3dfd3'],
};

const pine = (x: number, y: number, s: number, fill: string) => (
  <path key={`${x}-${y}`} d={`M${x} ${y - 90 * s}l${22 * s} ${34 * s}h-${10 * s}l${22 * s} ${32 * s}h-${12 * s}l${24 * s} ${34 * s}h-${92 * s}l${24 * s}-${34 * s}h-${12 * s}l${22 * s}-${32 * s}h-${10 * s}z`} fill={fill} />
);
const windowPane = (x: number, y: number, w = 18, h = 24, fill = '#37536b') => (
  <g key={`${x}-${y}`}><rect x={x} y={y} width={w} height={h} rx="2" fill={fill} /><path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`} stroke="#f6efe4" strokeWidth="1.5" opacity=".7" /></g>
);

function Outside({ place }: { place: Place }) {
  switch (place) {
    case 'coast': return (<>
      <circle cx="318" cy="86" r="30" fill="#fff4d2" />
      <rect y="205" width="400" height="195" fill="#3f86a8" />
      <path d="M0 232c60-8 90 8 150 0s100-10 250 2v8c-150-10-190 2-250 4s-100-10-150-2z" fill="#6aa9c2" />
      <path d="M0 262c70-30 150-22 210 12 44 25 56 74 70 126H0z" fill="#c8b490" />
      <path d="M0 300c60-26 130-8 172 20 30 20 42 46 52 80H0z" fill="#a8956f" />
      <path d="M58 176h96v98H58z" fill="#fbf7ee" /><path d="M154 206h52v68h-52z" fill="#ede6d6" />
      <path d="M52 176h108v-10H52zM154 206h58v-9h-58z" fill="#b8613f" />
      {windowPane(74, 194)}{windowPane(116, 194)}<path d="M92 274v-34a12 12 0 0 1 24 0v34z" fill="#2f6f8f" />{windowPane(170, 224)}
      <path d="M232 276c8-34 30-34 38 0z" fill="#5f7d4b" /><path d="M30 286c6-22 26-22 32 0z" fill="#6f8c55" />
    </>);
    case 'cabin': return (<>
      <path d="M0 210 90 130l70 62 66-84 90 96 84-54v150H0z" fill="#8aa3a6" />
      {[[30, 270, 1], [72, 262, 1.2], [356, 268, 1.1], [318, 256, 0.9]].map(([x, y, s]) => pine(x!, y!, s!, '#3f5f4e'))}
      <path d="M0 268c90-22 260-22 400 0v132H0z" fill="#61784f" />
      <path d="M124 214h152v100H124z" fill="#8a5a3b" /><path d="M124 230h152M124 250h152M124 270h152M124 290h152" stroke="#6f452c" strokeWidth="3" />
      <path d="M108 220 200 146l92 74z" fill="#4a3428" /><path d="M244 150h18v40h-18z" fill="#5b4336" />
      <path d="M253 140c-8-14 10-20 2-34" stroke="#f4efe6" strokeWidth="7" fill="none" strokeLinecap="round" opacity=".8" />
      {windowPane(146, 242, 28, 30, '#f7c66b')}{windowPane(226, 242, 28, 30, '#f7c66b')}<path d="M188 314v-56h26v56z" fill="#3a271d" />
      {[[46, 352, 1.3], [366, 356, 1.4]].map(([x, y, s]) => pine(x!, y!, s!, '#2d4a3c'))}
    </>);
    case 'city': return (<>
      <circle cx="92" cy="92" r="34" fill="#ffe9bd" />
      <path d="M232 250V118l22-34 22 34v132zM296 250V132l20-30 20 30v118z" fill="#c49a80" />
      <path d="M244 140h20v30h-20zM306 152h18v28h-18z" fill="#8d6a5b" /><circle cx="285" cy="176" r="12" fill="#8d6a5b" />
      <path d="M0 236h60v-34h56v52h52v-30h64v26h74v-40h58v30h36v160H0z" fill="#d9a386" />
      <path d="M0 280l40-26 40 26zM104 270l46-30 46 30zM250 282l42-28 42 28z" fill="#a8503a" />
      <path d="M0 280h80v120H0z" fill="#f1dcc2" /><path d="M104 270h92v130h-92z" fill="#e8b98e" /><path d="M196 298h54v102h-54z" fill="#f6ead6" /><path d="M250 282h84v118h-84z" fill="#d68a6a" /><path d="M334 268h66v132h-66z" fill="#efd3ac" />
      {[16, 48].flatMap((x) => [298, 340].map((y) => windowPane(x, y)))}{[118, 158].flatMap((x) => [290, 336].map((y) => windowPane(x, y)))}{[264, 300].flatMap((x) => [300, 346].map((y) => windowPane(x, y)))}{[348, 374].flatMap((y) => windowPane(y, 292, 14, 22))}
    </>);
    case 'vineyard': return (<>
      <circle cx="300" cy="104" r="36" fill="#fff0c4" />
      <path d="M0 214c80-48 160-40 240-4 52 22 104 16 160-16v206H0z" fill="#a9ab6a" />
      <path d="M0 256c100-44 220-26 400 20v124H0z" fill="#8c9a52" />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${-40 + i * 46} 400C${30 + i * 36} 340 ${90 + i * 26} 300 ${150 + i * 18} 268`} stroke="#5f7336" strokeWidth="9" strokeDasharray="1 13" strokeLinecap="round" fill="none" />)}
      <path d="M78 190h96v74H78z" fill="#f3e4c6" /><path d="M68 194l58-40 58 40z" fill="#b1573a" /><path d="M174 214h40v50h-40z" fill="#e4d0ac" /><path d="M170 216l24-18 24 18z" fill="#9c4a31" />
      {windowPane(94, 208, 16, 22)}{windowPane(142, 208, 16, 22)}<path d="M116 264v-34a10 10 0 0 1 20 0v34z" fill="#6d4a33" />
      <path d="M240 262c-14-30-8-82 4-100 12 18 18 70 4 100zM268 268c-11-22-7-62 3-76 10 14 15 54 3 76z" fill="#48603c" />
    </>);
    case 'surf': return (<>
      <circle cx="86" cy="88" r="30" fill="#fff7d6" />
      <rect y="190" width="400" height="120" fill="#2f8fa3" />
      <path d="M0 222q25-14 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0v10H0zM0 262q30-16 60 0t60 0 60 0 60 0 60 0 60 0 40 0v12H0z" fill="#8fd0d4" />
      <path d="M0 296c110-24 240 10 400-14v118H0z" fill="#ecd3a4" />
      <path d="M232 228h118v96H232z" fill="#fbf6ea" /><path d="M224 232l66-40 72 40z" fill="#2f6f8f" />
      {windowPane(248, 250, 24, 26)}<path d="M296 324v-62h30v62z" fill="#d98b52" />
      <path d="M70 356c-14-40-12-96 2-116 16 20 18 78 2 116z" fill="#e8724f" /><path d="M104 358c-13-34-11-84 2-102 14 18 16 68 2 102z" fill="#f2c14e" />
      <path d="M352 240c-2 30-2 60 0 84" stroke="#8b6b45" strokeWidth="6" /><path d="M352 242c-22-14-40-8-48 6 18-6 34-4 48-2 2-18 20-30 40-26-16 4-28 12-36 24 16-2 30 4 36 18-14-10-28-14-40-16z" fill="#4e7d55" />
    </>);
    case 'loft': return (<>
      <path d="M48 96h304v304H48z" fill="#3e7ca6" />
      {Array.from({ length: 12 }, (_, r) => Array.from({ length: 12 }, (_, c) => <rect key={`${r}-${c}`} x={54 + c * 25} y={102 + r * 25} width="19" height="19" rx="3" fill={(r + c) % 2 ? '#4c8ab3' : '#5a97bd'} />))}
      <path d="M38 96h324V80H38z" fill="#efe6d4" /><path d="M58 80l30-26h224l30 26z" fill="#b4573c" />
      {[84, 180, 276].flatMap((x) => [128, 222].map((y) => <g key={`${x}-${y}`}><rect x={x - 6} y={y - 6} width="52" height="68" rx="26" fill="#f4eee0" />{windowPane(x, y, 40, 58, '#2f4a63')}<path d={`M${x - 10} ${y + 62}h60M${x - 6} ${y + 46}v16M${x + 6} ${y + 46}v16M${x + 20} ${y + 46}v16M${x + 34} ${y + 46}v16M${x + 46} ${y + 46}v16M${x - 10} ${y + 46}h60`} stroke="#243544" strokeWidth="2.5" /></g>))}
      <path d="M174 400v-76a26 26 0 0 1 52 0v76z" fill="#d9a24c" /><circle cx="216" cy="362" r="3" fill="#5a3d1e" />
    </>);
    case 'barn': return (<>
      <circle cx="96" cy="110" r="32" fill="#fff1c9" />
      <path d="M0 236c110-26 260-20 400 6v158H0z" fill="#cda655" />
      <path d="M0 300c120-22 270-6 400 14v86H0z" fill="#b78d3e" />
      <path d="M62 198h150v104H62z" fill="#c9bda6" /><path d="M48 202l89-56 89 56z" fill="#8f4a32" />
      {[[74, 214], [100, 230], [180, 212], [166, 280], [84, 270], [190, 252]].map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="20" height="10" rx="4" fill="#b3a68d" />)}
      <path d="M116 302v-48a21 21 0 0 1 42 0v48z" fill="#5c3b28" />{windowPane(176, 226, 20, 22)}
      <path d="M300 312c-4-40 2-62 6-76h12c2 18 8 44 4 76z" fill="#6b4a30" /><circle cx="306" cy="210" r="56" fill="#6d7f3e" /><circle cx="268" cy="228" r="34" fill="#7b8d47" /><circle cx="346" cy="232" r="36" fill="#61733a" />
    </>);
    case 'lake': return (<>
      <path d="M0 220 80 140l64 58 76-92 92 100 88-64v158H0z" fill="#8797b6" />
      <path d="M0 226c60-22 130-18 200 0s130 20 200 0v30H0z" fill="#57745c" />
      {[[40, 244, 0.7], [72, 242, 0.55], [340, 244, 0.8], [368, 246, 0.6]].map(([x, y, s]) => pine(x!, y!, s!, '#3d5a48'))}
      <rect y="246" width="400" height="154" fill="#6f8fb6" />
      <path d="M40 280h120M230 300h130M80 340h90M260 364h100" stroke="#c9d6ea" strokeWidth="4" strokeLinecap="round" opacity=".7" />
      <path d="M150 196h96v56h-96z" fill="#9a6442" /><path d="M140 200l58-36 58 36z" fill="#4c3527" />{windowPane(164, 212, 20, 24, '#f7c66b')}{windowPane(212, 212, 20, 24, '#f7c66b')}
      <path d="M116 256h168v8H116z" fill="#6b4a33" />
      <path d="M92 322c40 20 130 20 172 0-10 30-30 38-86 38s-76-8-86-38z" fill="#c75b3f" /><path d="M200 292l34 58" stroke="#6b4a33" strokeWidth="6" strokeLinecap="round" />
    </>);
  }
}

const rooms: Record<Place, { wall: string; floor: string; soft: string; accent: string }> = {
  coast: { wall: '#eef0ea', floor: '#c9a97e', soft: '#f9f7f1', accent: '#3f86a8' },
  cabin: { wall: '#c49a72', floor: '#7d5334', soft: '#eadfce', accent: '#61784f' },
  city: { wall: '#efe2d3', floor: '#a9785a', soft: '#f8f1e7', accent: '#b4573c' },
  vineyard: { wall: '#f1e6cf', floor: '#b07d50', soft: '#faf4e6', accent: '#7a8a46' },
  surf: { wall: '#e4f0ee', floor: '#d3b489', soft: '#fbfaf4', accent: '#e8724f' },
  loft: { wall: '#e6e8ea', floor: '#8d6b52', soft: '#f4f2ee', accent: '#3e7ca6' },
  barn: { wall: '#d8cbb2', floor: '#8a6a47', soft: '#efe7d6', accent: '#8f4a32' },
  lake: { wall: '#dfe4ee', floor: '#9c7556', soft: '#f3f1ec', accent: '#c75b3f' },
};

function Inside({ place, view, sky }: { place: Place; view: View; sky: string }) {
  const { wall, floor, soft, accent } = rooms[place];
  const frame = (x: number, y: number, w: number, h: number) => (
    <g>
      <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} rx="6" fill={soft} />
      <rect x={x} y={y} width={w} height={h} fill={`url(#${sky})`} />
      <path d={`M${x} ${y + h * 0.72}q${w * 0.3} ${-h * 0.22} ${w * 0.6} 0t${w * 0.4} ${-h * 0.06}V${y + h}H${x}z`} fill={accent} opacity=".55" />
      <path d={`M${x + w / 2} ${y}v${h}`} stroke={soft} strokeWidth="6" />
    </g>
  );
  return (<>
    <rect width="400" height="400" fill={wall} />
    <rect y="292" width="400" height="108" fill={floor} />
    <path d="M0 328h400M0 366h400M90 292v36M250 328v38M160 366v34" stroke="#000" strokeOpacity=".12" strokeWidth="2" />
    {view === 'living' && (<>
      {frame(112, 70, 176, 118)}
      <rect x="58" y="214" width="250" height="62" rx="20" fill={accent} /><rect x="44" y="238" width="278" height="60" rx="18" fill={accent} /><rect x="44" y="238" width="278" height="60" rx="18" fill="#000" opacity=".1" />
      <rect x="80" y="224" width="56" height="40" rx="12" fill={soft} /><rect x="232" y="224" width="56" height="40" rx="12" fill="#e4b968" />
      <path d="M344 298v-70" stroke="#5a4636" strokeWidth="5" /><path d="M322 228h44l-10-30h-24z" fill="#f2d79b" />
      <ellipse cx="190" cy="336" rx="96" ry="22" fill={soft} opacity=".85" /><rect x="146" y="306" width="88" height="14" rx="7" fill="#6b4a33" /><path d="M160 320v18M220 320v18" stroke="#6b4a33" strokeWidth="6" />
    </>)}
    {view === 'bedroom' && (<>
      {frame(48, 72, 96, 132)}
      <rect x="166" y="150" width="190" height="96" rx="16" fill={accent} />
      <rect x="150" y="238" width="222" height="78" rx="12" fill={soft} /><rect x="150" y="272" width="222" height="44" rx="10" fill={accent} opacity=".7" />
      <rect x="178" y="214" width="72" height="38" rx="14" fill="#fff" /><rect x="272" y="214" width="72" height="38" rx="14" fill="#fff" />
      <rect x="96" y="256" width="48" height="58" rx="6" fill="#8a6145" /><path d="M120 256v-26" stroke="#5a4636" strokeWidth="4" /><path d="M102 232h36l-8-22h-20z" fill="#f2d79b" />
    </>)}
    {view === 'kitchen' && (<>
      {frame(214, 62, 132, 100)}
      <path d="M44 98h130" stroke="#6b4a33" strokeWidth="8" />{[58, 92, 128, 152].map((x, i) => <rect key={x} x={x} y={96 - 22 - (i % 2) * 8} width="18" height={22 + (i % 2) * 8} rx="5" fill={i % 2 ? accent : soft} />)}
      <rect x="28" y="224" width="344" height="16" rx="4" fill="#5c4636" /><rect x="36" y="240" width="328" height="86" fill={accent} />
      <path d="M118 240v86M200 240v86M282 240v86" stroke="#000" strokeOpacity=".18" strokeWidth="3" />
      {[104, 132, 214, 296].map((x) => <circle key={x} cx={x} cy="262" r="4" fill={soft} />)}
      <path d="M262 224v-34q0-14 16-14t14 12" stroke="#8c949c" strokeWidth="7" fill="none" strokeLinecap="round" /><ellipse cx="92" cy="216" rx="30" ry="9" fill="#d9a24c" /><circle cx="84" cy="206" r="10" fill="#c75b3f" /><circle cx="102" cy="208" r="9" fill="#e4b968" />
    </>)}
  </>);
}

/** One picture. It fills its box, so give the box a size or an aspect ratio. */
export function Scene({ place, view = 'outside', label }: { place: Place; view?: View; label?: string }) {
  const sky = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [top, bottom] = skies[place];
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{ display: 'block' }} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs><linearGradient id={sky} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset=".7" stopColor={bottom} /></linearGradient></defs>
      {view === 'outside' || view === 'terrace' ? (<>
        <rect width="400" height="400" fill={`url(#${sky})`} />
        <Outside place={place} />
        {view === 'terrace' && (<>
          <path d="M0 330h400v70H0z" fill={rooms[place].floor} />
          <path d="M0 296h400M20 296v40M76 296v40M132 296v40M188 296v40M244 296v40M300 296v40M356 296v40" stroke="#3a2d24" strokeWidth="6" />
          <ellipse cx="286" cy="340" rx="52" ry="12" fill={rooms[place].soft} /><path d="M286 342v40" stroke="#3a2d24" strokeWidth="7" /><path d="M272 338v-26h10v26M296 338v-16h14v16" fill={rooms[place].accent} />
        </>)}
      </>) : <Inside place={place} view={view} sky={sky} />}
    </svg>
  );
}
