/** Emblema oficial do Mil Vezes Sim (PNG sem fundo). */
export function LogoMark({ className = '', title }: { className?: string; title?: string }) {
  return (
    <img
      src="/brand-icon.png"
      alt={title ?? ''}
      aria-hidden={title ? undefined : true}
      decoding="async"
      className={`object-contain select-none ${className}`}
    />
  )
}
