// Built-in product drawings: shown until a photo loads, and kept if it never does.
const I = '#211c4e', Y = '#f4a40c', R = '#b8155a', G = '#19734a', B = '#3d6fc4', W = '#8a5a3b', S = '#a9a6c0'
const line = (d, c = I, w = 4) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
const dot = (x, y, r, c) => <circle cx={x} cy={y} r={r} fill={c} />
const box = (x, y, w, h, c, r = 4) => <rect x={x} y={y} width={w} height={h} rx={r} fill={c} />
const shape = (d, c) => <path d={d} fill={c} />

const dress = c => shape('M38 10l5 8h14l5-8 4 22-8 8 22 50H20l22-50-8-8z', c)
const shirt = c => <>{shape('M35 12l15 8 15-8 24 17-10 17-9-5v47H30V41l-9 5-10-17z', c)}{line('M50 22v62', '#fff', 2)}</>
const bag = c => <>{line('M35 40v-8a15 15 0 0 1 30 0v8', I)}{box(18, 38, 64, 48, c, 10)}{dot(50, 54, 4, Y)}</>
const earrings = c => <>{[30, 70].map(x => <g key={x}>{line(`M${x} 18v22`, Y, 3)}{dot(x, 16, 4, Y)}<ellipse cx={x} cy="60" rx="13" ry="20" fill={c} /></g>)}</>
const glasses = c => <>{line('M8 44l8-10M92 44l-8-10M42 48q8-7 16 0')}{box(8, 42, 36, 24, c, 11)}{box(56, 42, 36, 24, c, 11)}</>
const ball = c => <>{dot(50, 50, 36, c)}{line('M14 50h72M50 14v72M24 25q22 25 0 50M76 25q-22 25 0 50', I, 2.500)}</>

const drawings = [
  [/gown|skirt/, () => dress(I)],
  [/green dress/, () => dress(G)], [/gray dress/, () => dress(S)], [/tartan/, () => dress(R)],
  [/summer/, () => dress(Y)], [/dress|frock/, () => dress(B)],
  [/shirt/, p => shirt([B, G, R, I][p.id % 4])],
  [/backpack/, () => bag(S)], [/handbag black/, () => bag(I)], [/handbag/, () => bag(B)],
  [/tropical/, () => earrings(R)], [/earring/, () => earrings(G)],
  [/green and black/, () => glasses(G)], [/glasses/, () => glasses(I)],
  [/watch/, () => <>{box(38, 6, 24, 88, W, 8)}{dot(50, 50, 24, Y)}{dot(50, 50, 18, '#fff')}{line('M50 38v12l9 6')}</>],
  [/table lamp/, () => <>{shape('M32 14h36l12 34H20z', Y)}{line('M50 48v36')}{box(32, 82, 36, 8, I)}</>],
  [/bedside/, () => <>{box(20, 24, 60, 52, W)}{line('M20 50h60', '#fff', 2)}{dot(50, 37, 3, Y)}{dot(50, 63, 3, Y)}{line('M26 76v14M74 76v14', W, 6)}</>],
  [/swing/, () => <>{line('M24 8l6 58M76 8l-6 58', W, 3)}{box(22, 64, 56, 14, R, 6)}</>],
  [/photo frame/, () => <>{box(14, 18, 72, 64, W)}{box(22, 26, 56, 48, '#fff')}{shape('M26 70l18-24 12 15 8-9 12 18z', G)}{dot(66, 38, 6, Y)}</>],
  [/plant/, () => <><ellipse cx="36" cy="38" rx="12" ry="24" fill={G} transform="rotate(-30 36 38)" /><ellipse cx="64" cy="38" rx="12" ry="24" fill={G} transform="rotate(30 64 38)" /><ellipse cx="50" cy="30" rx="11" ry="24" fill="#2c9a66" />{shape('M28 56h44l-7 36H35z', R)}</>],
  [/hand blender/, () => <>{box(40, 8, 20, 46, I, 9)}{box(45, 54, 10, 22, S)}{shape('M34 92l6-18h20l6 18z', S)}{dot(50, 22, 4, Y)}</>],
  [/blender/, () => <>{shape('M30 14h40l-6 52H36z', S)}{box(28, 66, 44, 26, I, 6)}{box(34, 8, 32, 8, I)}{dot(50, 79, 5, Y)}</>],
  [/microwave/, () => <>{box(8, 24, 84, 52, I, 8)}{box(16, 32, 52, 36, S)}{dot(80, 38, 4, Y)}{dot(80, 52, 4, '#fff')}</>],
  [/wok|^pan$/, () => <>{line('M66 50l28-8', W, 8)}{shape('M8 46h62q-4 30-31 30T8 46z', I)}</>],
  [/pot/, () => <>{box(20, 42, 60, 42, S, 10)}{box(8, 50, 84, 7, I)}{shape('M22 42q28-24 56 0z', '#cfe0f5')}{dot(50, 27, 5, I)}</>],
  [/knife/, () => <>{shape('M12 58q30-40 62-40v30z', S)}<rect x="62" y="40" width="32" height="14" rx="6" fill={I} transform="rotate(25 68 47)" /></>],
  [/lunch/, () => <>{box(14, 34, 72, 48, G, 10)}{box(14, 26, 72, 14, I)}{box(44, 36, 12, 14, Y)}</>],
  [/mug/, () => <>{line('M50 16v70M50 34l-22-8M50 48l22-8', W, 5)}{box(32, 84, 36, 8, W)}{box(14, 28, 20, 20, R)}{box(66, 42, 20, 20, B)}</>],
  [/spice/, () => <>{[18, 42, 66].map((x, i) => <g key={x}>{box(x, 30, 16, 34, [R, Y, G][i])}{box(x, 22, 16, 8, I)}</g>)}{box(10, 64, 80, 8, W)}</>],
  [/cricket bat/, () => <g transform="rotate(35 50 50)">{box(40, 32, 20, 64, '#d9a566', 6)}{box(45, 4, 10, 30, I)}</g>],
  [/helmet/, () => <>{shape('M18 56a32 34 0 0 1 64 0v8H18z', B)}{line('M30 66v16h48V66M30 74h48', S)}</>],
  [/racket/, () => <g transform="rotate(35 50 50)"><ellipse cx="50" cy="34" rx="22" ry="28" fill="#fff" stroke={R} strokeWidth="6" />{line('M40 14v40M50 8v52M60 14v40M32 26h36M30 38h40', S, 1.500)}{line('M50 62v32', I, 9)}</g>],
  [/basketball/, () => ball('#e8761e')], [/volleyball/, () => ball(Y)], [/football/, () => ball('#fff')],
]

export default function Drawing({ product }) {
  const found = drawings.find(([test]) => test.test(product.name.toLowerCase()))
  return <svg viewBox="0 0 100 100" aria-hidden="true">{found ? found[1](product) : box(25, 25, 50, 50, S)}</svg>
}
