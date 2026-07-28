const VARIANTS = {
  new: 'bg-berry text-cream-50',
  bestseller: 'bg-gold text-white',
  sale: 'bg-ink text-cream-50',
  outline: 'bg-cream-50/90 text-ink border border-ink/15',
}

export default function Badge({ children, variant = 'outline', className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow-soft ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
