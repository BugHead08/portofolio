import './dog.css'

function Husky({ size = 420 }) {
  return (
    <div className="dog" style={{ width: size }}>
      <svg viewBox="0 0 200 220" stroke="#1d232c" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        {/* bushy tail */}
        <path className="tail" fill="#4a5362" d="M148 186 Q196 186 194 138 Q192 116 172 114 Q184 138 170 152 Q160 162 140 164 Z" />
        {/* broad body and chest */}
        <path fill="#4a5362" d="M50 118 Q24 160 32 208 L168 208 Q176 160 150 118 Z" />
        <path fill="#f4f6f8" d="M68 128 L132 128 L126 160 L134 162 L116 178 L120 190 L100 200 L80 190 L84 178 L66 162 L74 160 Z" />
        <g fill="#f4f6f8">
          <rect x="54" y="170" width="34" height="44" rx="13" />
          <rect x="112" y="170" width="34" height="44" rx="13" />
        </g>
        <g className="head">
          <path className="ear left" fill="#3b4250" d="M46 62 L44 6 L86 34 Z" />
          <path className="ear right" fill="#3b4250" d="M154 62 L156 6 L114 34 Z" />
          <path fill="#c9a4a8" stroke="none" d="M52 48 L51 19 L73 34 Z M148 48 L149 19 L127 34 Z" />
          {/* angular head with husky mask */}
          <path fill="#4a5362" d="M100 24 Q148 24 160 66 L170 98 L152 100 L156 116 L132 120 L100 138 L68 120 L44 116 L48 100 L30 98 L40 66 Q52 24 100 24 Z" />
          <path fill="#f4f6f8" stroke="none" d="M100 50 L112 62 Q140 50 148 76 L150 104 L130 116 L100 133 L70 116 L50 104 L52 76 Q60 50 88 62 Z" />
          {/* strong brows */}
          <path fill="none" strokeWidth="6" d="M62 60 L90 70 M138 60 L110 70" />
          <g className="eyes" stroke="none">
            <path fill="#4fc3f7" d="M66 70 L90 75 Q84 86 72 82 Z M134 70 L110 75 Q116 86 128 82 Z" />
            <circle cx="79" cy="77" r="3.5" fill="#10141a" />
            <circle cx="121" cy="77" r="3.5" fill="#10141a" />
          </g>
          <path className="tongue" fill="#ef7d8e" d="M90 114 Q90 136 100 136 Q110 136 110 114 Z" />
          {/* square muzzle */}
          <path fill="#fff" d="M80 90 Q100 82 120 90 L124 112 Q112 122 100 114 Q88 122 76 112 Z" />
          <path fill="#10141a" d="M87 91 Q100 86 113 91 L100 104 Z" />
          <path fill="none" d="M100 104 V113" />
        </g>
        {/* studded collar */}
        <path fill="none" stroke="#161a20" strokeWidth="11" d="M62 134 Q100 156 138 134" />
        <path fill="none" stroke="#cfd6de" strokeWidth="4" strokeDasharray="1 12" d="M66 137 Q100 156 134 137" />
      </svg>
    </div>
  )
}

export default function Dogs() {
  return (
    <div className="dog-pop" aria-hidden="true">
      <Husky />
    </div>
  )
}