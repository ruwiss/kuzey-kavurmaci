const patterns = {
  sun: (ink) => (
    <g stroke={ink} strokeWidth="2" fill="none" opacity=".7">
      <circle cx="120" cy="96" r="13" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <path key={angle} d="M120 77v-7" transform={`rotate(${angle} 120 96)`} />
      ))}
    </g>
  ),
  waves: (ink) => (
    <g stroke={ink} strokeWidth="2.5" fill="none" opacity=".7">
      {[82, 94, 106].map((y) => (
        <path key={y} d={`M92 ${y}q7-9 14 0t14 0t14 0t14 0`} />
      ))}
    </g>
  ),
  mountain: (ink) => (
    <g fill={ink}>
      <path d="m90 112 22-36 10 15 8-11 20 32z" />
      <path d="m106 86 6-10 6 9-6-2z" fill="#f7f1e7" />
      <circle cx="140" cy="76" r="6" fill="#b9582f" />
    </g>
  ),
  dots: (ink) => (
    <g fill={ink} opacity=".75">
      {[0, 1, 2].flatMap((row) =>
        [0, 1, 2, 3, 4].map((col) => (
          <circle key={`${row}-${col}`} cx={96 + col * 12} cy={78 + row * 13} r={(row + col) % 2 ? 2.5 : 4.5} />
        )),
      )}
    </g>
  ),
  stripes: (ink) => (
    <g stroke={ink} strokeWidth="5" opacity=".65">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${92 + i * 11} 112l14-36`} />
      ))}
    </g>
  ),
}

const shapes = {
  bag: ({ bag, label, ink, pattern, origin, region }) => (
    <>
      <path d="M68 46h104l8 164q0 8-9 8H69q-9 0-9-8z" fill={bag} />
      <path d="M68 46h104l1 20H67z" fill="#000" opacity=".22" />
      <rect x="66" y="34" width="108" height="14" rx="3" fill={bag} />
      <path d="M76 34v14M88 34v14M100 34v14M112 34v14M124 34v14M136 34v14M148 34v14M160 34v14" stroke="#fff" strokeOpacity=".16" />
      <path d="M160 68l8 148" stroke="#fff" strokeOpacity=".13" strokeWidth="9" />
      <rect x="80" y="66" width="80" height="126" rx="40" fill={label} />
      {patterns[pattern](ink)}
      <text x="120" y="136" textAnchor="middle" fill={ink} fontSize="11.5" fontWeight="700" letterSpacing="1">{origin}</text>
      <text x="120" y="153" textAnchor="middle" fill={ink} fontSize="11" fontStyle="italic" fontFamily="'Playfair Display', Georgia, serif">{region}</text>
      <path d="M104 163h32" stroke={ink} strokeOpacity=".4" />
      <text x="120" y="176" textAnchor="middle" fill={ink} fontSize="7" letterSpacing="1.5">KUZEY · 250g</text>
    </>
  ),
  dripper: ({ main, accent }) => (
    <>
      <path d="M62 70h116l-34 96H96z" fill={main} />
      <ellipse cx="120" cy="70" rx="58" ry="12" fill={accent} />
      <ellipse cx="120" cy="70" rx="48" ry="7" fill="#2b1a12" />
      <path d="M90 88q14 36 22 64M122 90q0 34-4 66M150 88q-10 38-20 62" stroke="#fff" strokeOpacity=".25" strokeWidth="3" fill="none" />
      <path d="M172 86q32 6 16 36t-34 22" stroke={main} strokeWidth="13" fill="none" />
      <ellipse cx="120" cy="175" rx="56" ry="10" fill={accent} />
      <rect x="92" y="164" width="56" height="12" rx="4" fill={main} />
    </>
  ),
  carafe: ({ main, accent }) => (
    <>
      <path d="M94 52h52l-5 34c32 16 42 50 36 90q-4 28-26 30H89q-22-2-26-30c-6-40 4-74 36-90z" fill="#fff" fillOpacity=".45" stroke={accent} strokeWidth="4" />
      <path d="M69 148h102c4 14 3 28 1 34q-6 18-22 20H90q-16-2-22-20-3-12 1-34z" fill={main} fillOpacity=".85" />
      <rect x="90" y="40" width="60" height="16" rx="7" fill={accent} />
      <path d="M150 120h14M154 134h10M150 148h14M154 162h10" stroke={accent} strokeWidth="2.5" />
      <path d="M86 104q-14 24-10 62" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
    </>
  ),
  grinder: ({ main, accent }) => (
    <>
      <path d="M120 62V36h54" stroke={main} strokeWidth="8" strokeLinecap="round" fill="none" />
      <circle cx="178" cy="36" r="13" fill={accent} />
      <rect x="90" y="56" width="60" height="18" rx="6" fill="#77716c" />
      <rect x="84" y="72" width="72" height="140" rx="12" fill={main} />
      <rect x="84" y="112" width="72" height="56" fill={accent} />
      <path d="M94 112v56M106 112v56M118 112v56M130 112v56M142 112v56" stroke="#000" strokeOpacity=".18" strokeWidth="3" />
      <path d="M98 78v128" stroke="#fff" strokeOpacity=".18" strokeWidth="7" />
    </>
  ),
  kettle: ({ main, accent }) => (
    <>
      <path d="M82 100h84l14 100q0 10-10 10H78q-10 0-10-10z" fill={main} />
      <path d="M78 140C40 144 62 82 26 74" stroke={main} strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M162 108q50-4 44 36t-32 44" stroke={accent} strokeWidth="14" strokeLinecap="round" fill="none" />
      <ellipse cx="124" cy="100" rx="42" ry="10" fill="#4a423d" />
      <circle cx="124" cy="84" r="12" fill="#f7f1e7" stroke={accent} strokeWidth="4" />
      <path d="m124 84 6-5" stroke={main} strokeWidth="2.5" />
      <path d="M92 116l-7 80" stroke="#fff" strokeOpacity=".2" strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  press: ({ main, accent }) => (
    <>
      <circle cx="116" cy="28" r="12" fill={main} />
      <path d="M116 38v32" stroke="#8b8580" strokeWidth="5" />
      <rect x="70" y="64" width="92" height="18" rx="8" fill={main} />
      <rect x="76" y="80" width="80" height="120" fill="#fff" fillOpacity=".5" stroke={main} strokeWidth="3" />
      <rect x="79" y="122" width="74" height="75" fill={accent} fillOpacity=".85" />
      <path d="M79 122h74" stroke="#8b8580" strokeWidth="7" />
      <path d="M94 80v120M138 80v120" stroke={main} strokeWidth="6" />
      <path d="M160 96h26q12 0 12 14v52q0 14-12 16h-26" stroke={main} strokeWidth="10" fill="none" />
      <rect x="70" y="198" width="92" height="14" rx="5" fill={main} />
    </>
  ),
  filters: ({ main, accent }) => (
    <>
      <rect x="54" y="52" width="132" height="160" rx="8" fill={main} />
      <path d="M78 92h84l-42 82z" fill={accent} />
      <path d="M90 92l30 82 30-82" stroke={main} strokeOpacity=".3" strokeWidth="2" fill="none" />
      <text x="120" y="76" textAnchor="middle" fill={accent} fontSize="14" fontWeight="700" letterSpacing="3">V60 · 02</text>
      <text x="120" y="197" textAnchor="middle" fill={accent} fontSize="11" letterSpacing="2">100 ADET</text>
    </>
  ),
  mug: ({ main, accent }) => (
    <>
      <path d="M62 86h100v92q0 30-30 30H92q-30 0-30-30z" fill={main} />
      <path d="M160 104h14q24 2 24 30t-28 36h-12" stroke={main} strokeWidth="14" fill="none" />
      <ellipse cx="112" cy="86" rx="50" ry="11" fill={accent} />
      <ellipse cx="112" cy="88" rx="42" ry="7" fill="#3a2013" />
      <path d="M62 150q25 12 50 0t50 0v28q0 30-30 30H92q-30 0-30-30z" fill={accent} opacity=".9" />
      <path d="M94 64q-10-12 0-24M118 64q-10-14 0-30M142 64q-10-12 0-24" stroke="#8e7b6c" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".6" />
    </>
  ),
  spoon: ({ main, accent }) => (
    <g transform="rotate(38 120 120)">
      <rect x="112" y="92" width="16" height="132" rx="8" fill={main} />
      <circle cx="120" cy="66" r="42" fill={main} />
      <circle cx="120" cy="66" r="31" fill={accent} />
      <g fill="#4a2414">
        <ellipse cx="108" cy="62" rx="9" ry="13" transform="rotate(-30 108 62)" />
        <ellipse cx="129" cy="56" rx="9" ry="13" transform="rotate(25 129 56)" />
        <ellipse cx="124" cy="80" rx="9" ry="13" transform="rotate(75 124 80)" />
      </g>
      <circle cx="120" cy="210" r="4" fill={accent} />
    </g>
  ),
}

const backgrounds = {
  'Çekirdek Kahve': '#efe3d0',
  Ekipman: '#e6e1d6',
  Aksesuar: '#f1e6da',
}

export default function ProductArt({ art, category, label }) {
  const background = backgrounds[category] ?? (art.type === 'bag' ? backgrounds['Çekirdek Kahve'] : backgrounds.Ekipman)
  return (
    <svg className="product-art" viewBox="0 0 240 240" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <rect width="240" height="240" fill={background} />
      <ellipse cx="122" cy="216" rx="78" ry="9" fill="#2b1a12" opacity=".12" />
      {shapes[art.type](art)}
    </svg>
  )
}
