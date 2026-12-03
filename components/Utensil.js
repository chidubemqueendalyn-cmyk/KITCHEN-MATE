
// Hand-drawn style SVG kitchen utensils (wood, steel, ceramic).
const W = "#a9763f", WD = "#7b4b32", S = "#c9d1d3", SD = "#8d989b";
export default function Utensil({ name = "spoon", size = 120, className = "" }) {
  const common = { width: size, height: size, viewBox: "0 0 120 120", className, role: "img", "aria-hidden": true };
  switch (name) {
    case "whisk": return (<svg {...common}><rect x="54" y="62" width="12" height="52" rx="6" fill={W} /><rect x="54" y="62" width="5" height="52" rx="2.5" fill={WD} opacity=".35" /><rect x="50" y="56" width="20" height="10" rx="3" fill={SD} />{[-22,-11,0,11,22].map((d)=>(<path key={d} d={`M60 56 C${60+d*2.2} 40 ${60+d*2.2} 14 60 6`} fill="none" stroke={S} strokeWidth="2.6" strokeLinecap="round" />))}<path d="M60 56 C60 40 60 14 60 6" fill="none" stroke={SD} strokeWidth="2.6" strokeLinecap="round" /></svg>);
    case "pin": return (<svg {...common}><rect x="22" y="48" width="76" height="24" rx="12" fill={W} /><rect x="22" y="48" width="76" height="9" rx="4.5" fill="#fff" opacity=".18" /><rect x="6" y="54" width="18" height="12" rx="6" fill={WD} /><rect x="96" y="54" width="18" height="12" rx="6" fill={WD} /><path d="M38 52v16M60 52v16M82 52v16" stroke={WD} strokeWidth="1" opacity=".35" /></svg>);
    case "ladle": return (<svg {...common}><path d="M36 20 C46 16 58 20 60 30 L64 92" fill="none" stroke={SD} strokeWidth="7" strokeLinecap="round" /><path d="M36 20 C46 16 58 20 60 30" fill="none" stroke={S} strokeWidth="3" strokeLinecap="round" /><path d="M22 94 a24 24 0 0 0 48 0 z" fill={S} stroke={SD} strokeWidth="2.5" /><ellipse cx="46" cy="94" rx="24" ry="5" fill={SD} opacity=".5" /></svg>);
    case "pot": return (<svg {...common}><rect x="20" y="46" width="80" height="54" rx="10" fill={S} stroke={SD} strokeWidth="2.5" /><rect x="20" y="46" width="80" height="14" rx="6" fill="#fff" opacity=".35" /><path d="M16 38h88a4 4 0 0 1 0 8H16a4 4 0 0 1 0-8z" fill={SD} /><rect x="50" y="26" width="20" height="10" rx="5" fill={WD} /><rect x="6" y="62" width="14" height="8" rx="4" fill={WD} /><rect x="100" y="62" width="14" height="8" rx="4" fill={WD} /></svg>);
    default: return (<svg {...common}><ellipse cx="60" cy="30" rx="22" ry="26" fill={W} /><ellipse cx="54" cy="24" rx="8" ry="12" fill="#fff" opacity=".18" /><path d="M54 52h12l3 62a9 9 0 0 1-18 0z" fill={WD} /><path d="M58 54l1 58" stroke="#fff" opacity=".2" strokeWidth="2" /></svg>);
  }
}
