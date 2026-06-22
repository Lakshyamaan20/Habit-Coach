export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-card px-5 py-3 font-body font-medium text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-ink text-paper hover:bg-ink/90 active:scale-[0.98]',
    secondary: 'bg-surface text-ink border border-line hover:border-ink/30 active:scale-[0.98]',
    ghost: 'bg-transparent text-muted hover:text-ink'
  }

  return (
    <button className={`${base} ${variants[variant] ?? variants.primary} ${className}`} {...props}>
      {children}
    </button>
  )
}
