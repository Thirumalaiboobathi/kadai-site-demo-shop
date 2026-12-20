// Product illustrations, drawn here as plain SVG (no photos, nothing downloaded). Colour comes from the product's `color` field.
const TONES: Record<string, [string, string, string]> = {   // base, dark, light
  maroon: ["#8a1f3f", "#5e1229", "#b4435f"], green: ["#2e7d4f", "#1d5535", "#58a477"], pink: ["#d6648f", "#a53f69", "#eb9ab9"],
  blue: ["#2f5d9e", "#1e3f72", "#5c88c4"], yellow: ["#e2b93b", "#b08a1c", "#f2d777"], white: ["#efe9df", "#cfc6b8", "#fbf8f2"],
  red: ["#c0392b", "#8c2519", "#e0695c"], orange: ["#e67e22", "#b35a0f", "#f4a95e"], black: ["#2b2b2b", "#121212", "#555555"], purple: ["#6c3a8c", "#47235f", "#9763b8"],
};

export function Saree({ id, color, category }: { id: string; color: string; category: string }) {
  const [base, dark, light] = TONES[color] ?? ["#a08c80", "#6f5f55", "#c8b8ac"];
  const k = id.replace(/[^a-z0-9]/gi, "");
  const gold = "var(--accent)";
  const kind = ["silk", "cotton", "kids", "men"].includes(category) ? category : "silk";
  return (
    <svg viewBox="0 0 160 110" role="img" aria-label={`${color} ${category}`} className="art" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={`dia${k}`} width="16" height="16" patternUnits="userSpaceOnUse"><path d="M8 2 14 8 8 14 2 8Z" fill={gold} opacity=".85" /></pattern>
        <pattern id={`chk${k}`} width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 7H14M7 0V14" stroke={light} strokeWidth="1.6" opacity=".7" /><path d="M0 0H14M0 0V14" stroke={dark} strokeWidth=".8" opacity=".5" /></pattern>
        <pattern id={`pls${k}`} width="10" height="10" patternUnits="userSpaceOnUse"><rect width="5" height="10" fill={light} opacity=".28" /></pattern>
      </defs>
      <rect width="160" height="110" fill={base} />
      {kind === "silk" && (<>
        <rect width="160" height="110" fill={`url(#pls${k})`} />
        <rect y="78" width="160" height="32" fill={dark} />
        <rect y="80" width="160" height="4" fill={gold} /><rect y="104" width="160" height="4" fill={gold} />
        <rect y="86" width="160" height="16" fill={`url(#dia${k})`} />
        {[30, 80, 130].map((x) => (<g key={x} transform={`translate(${x} 36)`} fill={gold}><path d="M0-14 8 0 0 14-8 0Z" opacity=".9" /><circle r="3" fill={dark} /></g>))}
        <path d="M0 0H22L0 40Z" fill={gold} opacity=".9" /><path d="M0 0H14L0 24Z" fill={dark} />
      </>)}
      {kind === "cotton" && (<>
        <rect width="160" height="110" fill={`url(#chk${k})`} />
        <rect y="82" width="160" height="28" fill={dark} /><rect y="86" width="160" height="3" fill={light} /><rect y="94" width="160" height="3" fill={light} /><rect y="102" width="160" height="3" fill={gold} />
      </>)}
      {kind === "kids" && (<>
        <rect width="160" height="110" fill={light} opacity=".35" />
        <path d="M58 8h44l8 20-12 6 4 76H58l4-76-12-6Z" fill={base} stroke={dark} strokeWidth="2" />
        <path d="M44 100c10 8 20-8 30 0s20-8 30 0 20-8 30 0V110H44Z" fill={dark} />
        <rect x="54" y="68" width="52" height="4" fill={gold} /><rect x="55" y="92" width="50" height="4" fill={gold} />
        <path d="M80 36l4 8-4 8-4-8Z" fill={gold} />
      </>)}
      {kind === "men" && (<>
        <rect width="160" height="110" fill={base} />
        <rect x="0" y="0" width="160" height="110" fill={light} opacity=".15" />
        <rect x="0" y="0" width="14" height="110" fill={dark} /><rect x="14" y="0" width="4" height="110" fill={gold} /><rect x="22" y="0" width="2" height="110" fill={gold} />
        <rect x="146" y="0" width="14" height="110" fill={dark} /><rect x="142" y="0" width="4" height="110" fill={gold} /><rect x="136" y="0" width="2" height="110" fill={gold} />
        <path d="M30 0h100l-10 110H40Z" fill={light} opacity=".12" />
      </>)}
    </svg>
  );
}
