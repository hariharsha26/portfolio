// Separate ink strokes let the loading sequence follow the original handwriting.
export function Signature({draw = false}: {draw?: boolean}) {
  const strokes = [
    'M190 70 C170 106 105 139 80 127 C59 117 130 72 190 75 C273 78 179 218 71 216 C16 216 140 135 247 133 C304 131 431 31 370 60 C287 94 192 171 201 230 C209 309 420 289 359 248 C301 209 132 267 65 342',
    'M267 128 C299 124 440 20 409 71 C391 102 302 174 246 214 C291 189 420 106 335 182 C282 228 323 225 379 180'
  ]
  return <svg className="signature" viewBox="50 49 370 300" fill="currentColor" aria-hidden="true">
    {draw && <defs><mask id="ink-mask">
      {strokes.map((d,i) => <path key={d} className={'ink ink-'+i} d={d} stroke="white" strokeWidth="46" pathLength="1" strokeLinecap="round" fill="none"/>)}
    </mask></defs>}
    <g mask={draw ? 'url(#ink-mask)' : undefined}>
      <path d="M189 69h4c-19 35-76 66-108 61-41-4 43-65 109-56 92 11-42 160-132 142-39-8 108-95 190-83 34-1 152-75 127-76-45-1-180 122-177 168 3 74 194 66 167 30-30-38-221-20-303 89l-4-3c61-106 275-143 309-89 31 50-169 47-177-25-7-62 123-175 188-173 29 4-89 81-129 81-85-8-224 76-187 78 64 4 200-132 126-136-55-5-136 45-105 50 29 4 84-26 102-58Z"/>
      <path d="M255 137c60-18 151-84 159-71 11 17-102 107-150 140 29-16 85-62 98-56 15 8-52 56-45 64 6 7 45-27 62-36l2 3c-36 25-66 47-73 34-9-17 61-60 52-62-16-4-89 62-111 62h-8C285 182 421 81 411 69c-7-8-106 60-157 71Z"/>
    </g>
  </svg>
}
