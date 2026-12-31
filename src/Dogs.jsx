import { useState } from 'react'
import './dogs.css'

function Dog({ coat = '#fffaf0', ear = '#e8b46c', size = 160 }) {
  const [happy, setHappy] = useState(false)
  return (
    <button
      className={`dog ${happy ? 'happy' : ''}`}
      style={{ width: size }}
      onClick={() => setHappy(true)}
      onAnimationEnd={(e) => e.animationName === 'jump' && setHappy(false)}
      aria-label="Pet the dog"
    >
      {happy && <span className="bubble">Woof!</span>}
      <svg viewBox="0 0 200 220" fill={coat} stroke="#4a3426" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path className="tail" d="M145 180 Q192 172 186 128 Q170 150 140 158" />
        <path d="M58 118 Q40 165 46 205 L154 205 Q160 165 142 118 Z" />
        <rect x="65" y="165" width="30" height="46" rx="15" />
        <rect x="105" y="165" width="30" height="46" rx="15" />
        <g className="head">
          <ellipse cx="100" cy="78" rx="58" ry="55" />
          <path className="ear left" fill={ear} d="M58 38 Q18 45 25 105 Q52 112 60 68 Z" />
          <path className="ear right" fill={ear} d="M142 38 Q182 45 175 105 Q148 112 140 68 Z" />
          <g className="eyes" fill="#2b1b12" stroke="none">
            <circle cx="78" cy="68" r="8" />
            <circle cx="122" cy="68" r="8" />
            <circle cx="81" cy="65" r="2.5" fill="#fff" />
            <circle cx="125" cy="65" r="2.5" fill="#fff" />
          </g>
          <path className="tongue" fill="#ff8fa3" d="M87 108 Q86 138 100 138 Q114 138 113 108 Z" />
          <ellipse cx="100" cy="100" rx="33" ry="22" />
          <ellipse cx="100" cy="90" rx="13" ry="9" fill="#2b1b12" />
          <path fill="none" d="M100 99 V108 M84 108 Q92 116 100 108 Q108 116 116 108" />
        </g>
        <path fill="none" stroke="#8a3b4a" strokeWidth="9" d="M65 130 Q100 146 135 130" />
        <circle cx="100" cy="149" r="8" fill="#f2b632" />
      </svg>
    </button>
  )
}

export default function Dogs() {
  return (
    <>
      <div className="dog-park">
        <Dog coat="#f3c67d" ear="#c98a45" size={130} />
        <Dog size={170} />
        <Dog coat="#a9744f" ear="#70472d" size={130} />
      </div>
      <div className="dog-corner"><Dog size={90} /></div>
    </>
  )
}