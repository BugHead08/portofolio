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
          {/* head with husky mask */}
          <path fill="#4b4f55" d="M100 24 Q148 24 160 66 L170 98 L152 100 L156 116 L132 124 L100 144 L68 124 L44 116 L48 100 L30 98 L40 66 Q52 24 100 24 Z" />
          <path fill="#f2efe8" stroke="none" d="M100 58 L108 66 Q128 46 144 68 L140 82 L150 106 L130 120 L100 138 L70 120 L50 106 L60 82 L56 68 Q72 46 92 66 Z" />
          {/* angry brows */}
          <path fill="none" strokeWidth="7" d="M60 54 L92 72 M140 54 L108 72" />
          <g className="eyes" stroke="none">
            <path fill="#c9711f" d="M66 66 L91 76 Q82 86 71 79 Z M134 66 L109 76 Q118 86 129 79 Z" />
            <circle cx="80" cy="77" r="3.2" fill="#10141a" />
            <circle cx="120" cy="77" r="3.2" fill="#10141a" />
          </g>
          {/* open snarling mouth */}
          <path fill="#2a1116" d="M70 100 Q100 110 130 100 Q130 134 100 138 Q70 134 70 100 Z" />
          <path fill="#e98a98" stroke="none" d="M73 102 Q100 112 127 102 L124 109 Q100 118 76 109 Z" />
          <path className="tongue" fill="#e2657a" stroke="none" d="M86 126 Q100 116 114 126 Q108 135 100 135 Q92 135 86 126 Z" />
          <path fill="#fff" strokeWidth="1.5" d="M77 107 L82 124 L87 111 L92 116 L96 112 L100 117 L104 112 L108 116 L113 111 L118 124 L123 107 Q100 117 77 107 Z" />
          <path fill="#fff" strokeWidth="1.5" d="M82 131 L86 120 L91 133 Z M109 133 L114 120 L118 131 Z" />
          {/* wrinkled muzzle and nose */}
          <path fill="#fff" d="M82 82 Q100 76 118 82 L130 102 Q100 114 70 102 Z" />
          <path fill="#10141a" d="M87 89 Q100 83 113 89 Q111 100 100 102 Q89 100 87 89 Z" />
          <path fill="none" strokeWidth="2" d="M86 82 Q92 86 97 82 M103 82 Q108 86 114 82 M100 102 V107" />
        </g>
        {/* studded collar */}
        <path fill="none" stroke="#1f4fbf" strokeWidth="11" d="M62 134 Q100 156 138 134" />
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