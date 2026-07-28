function Star({ fillPercent }) {
  const id = `star-clip-${Math.round(fillPercent * 100)}-${Math.random().toString(36).slice(2, 7)}`
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
      <defs>
        <linearGradient id={id}>
          <stop offset={`${fillPercent * 100}%`} stopColor="#C68A2E" />
          <stop offset={`${fillPercent * 100}%`} stopColor="#E7D9C2" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${id})`}
        d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1 1 5.79L10 14.9l-5.21 2.61 1-5.79-4.21-4.1 5.82-.85z"
      />
    </svg>
  )
}

export default function StarRating({ rating = 0, reviewCount, size = 'sm', light = false }) {
  const stars = Array.from({ length: 5 }, (_, i) => {
    const fill = Math.min(Math.max(rating - i, 0), 1)
    return <Star key={i} fillPercent={fill} />
  })

  return (
    <div className={`flex items-center gap-1.5 ${size === 'lg' ? 'scale-125 origin-left' : ''}`}>
      <div className="flex gap-0.5">{stars}</div>
      <span className={`text-xs font-medium ${light ? 'text-cream-200/80' : 'text-ink-soft'}`}>
        {rating.toFixed(1)}
        {typeof reviewCount === 'number' && (
          <span className={light ? 'text-cream-200/50' : 'text-ink-faint'}> ({reviewCount})</span>
        )}
      </span>
    </div>
  )
}
