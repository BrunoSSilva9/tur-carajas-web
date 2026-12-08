interface CreditoFotoProps {
  credito?: string
  className?: string
}

/** Crédito da fonte da foto, sobreposto no canto inferior direito da imagem. */
export function CreditoFoto({ credito, className = '' }: CreditoFotoProps) {
  if (!credito) return null
  return (
    <span
      className={`absolute bottom-1 right-1 z-10 max-w-[70%] truncate rounded bg-black/55 px-1.5 py-0.5 text-[10px] leading-tight text-white ${className}`}
    >
      {credito}
    </span>
  )
}
