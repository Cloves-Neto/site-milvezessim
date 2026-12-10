/** Marca vetorial (SVG) do Mil Vezes Sim: orquídea saindo do envelope com selo de cera. */
export function LogoMark({ className = '', title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      {/* ramos */}
      <g fill="none" stroke="#919B72" strokeWidth="2.2" strokeLinecap="round">
        <path d="M44 58 C34 54 26 60 16 54" />
        <path d="M76 58 C86 54 94 60 104 54" />
      </g>
      <g fill="#919B72">
        <ellipse cx="28" cy="55" rx="5" ry="2.2" transform="rotate(-25 28 55)" />
        <ellipse cx="22" cy="59" rx="4.5" ry="2" transform="rotate(20 22 59)" />
        <ellipse cx="92" cy="55" rx="5" ry="2.2" transform="rotate(25 92 55)" />
        <ellipse cx="98" cy="59" rx="4.5" ry="2" transform="rotate(-20 98 59)" />
      </g>
      <g fill="#E8C3BE" stroke="#C98C8F" strokeWidth="1">
        <circle cx="16" cy="53" r="3" />
        <circle cx="104" cy="53" r="3" />
      </g>
      {/* orquídea */}
      <g transform="translate(60 38)" stroke="#C98C8F" strokeWidth="1.2">
        <ellipse cx="0" cy="-15" rx="8" ry="14" fill="#F0D3CF" />
        <ellipse cx="-15" cy="-4" rx="14" ry="8" fill="#F0D3CF" transform="rotate(-25 -15 -4)" />
        <ellipse cx="15" cy="-4" rx="14" ry="8" fill="#F0D3CF" transform="rotate(25 15 -4)" />
        <ellipse cx="-9" cy="9" rx="9" ry="5" fill="#E8C3BE" transform="rotate(40 -9 9)" />
        <ellipse cx="9" cy="9" rx="9" ry="5" fill="#E8C3BE" transform="rotate(-40 9 9)" />
        <path d="M-6 0 Q0 -8 6 0 Q7 12 0 14 Q-7 12 -6 0Z" fill="#B85A6A" stroke="#8E3B4A" />
        <circle cx="0" cy="-2" r="2" fill="#F6E27A" stroke="none" />
      </g>
      {/* coração em linha */}
      <path d="M60 62 c-3 -4 -9 -2 -7 3 c1 3 7 6 7 6 s6 -3 7 -6 c2 -5 -4 -7 -7 -3z" fill="none" stroke="#7E2A35" strokeWidth="1.4" />
      {/* envelope */}
      <path d="M28 62 h64 v38 a4 4 0 0 1 -4 4 h-56 a4 4 0 0 1 -4 -4z" fill="#F5EBDD" stroke="#B39A62" strokeWidth="1.6" />
      <path d="M28 62 L60 86 L92 62" fill="#FBF5EC" stroke="#B39A62" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M28 104 L52 82 M92 104 L68 82" stroke="#B39A62" strokeWidth="1" opacity=".6" />
      {/* selo de cera */}
      <path d="M60 75 c5 -1 9 2 10 6 c3 2 2 8 -1 10 c-1 4 -6 6 -10 4 c-5 1 -9 -3 -9 -7 c-3 -3 -1 -8 2 -9 c1 -3 5 -5 8 -4z" fill="#7E2A35" />
      <circle cx="60" cy="85" r="6" fill="none" stroke="#A8474F" strokeWidth="1.2" />
    </svg>
  )
}
