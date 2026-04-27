/**
 * Button — reusable button / link component.
 *
 * Props:
 *   variant  — 'primary' | 'outline'  (default: 'primary')
 *   size     — 'default' | 'large'    (default: 'default')
 *   href     — if provided, renders an <a> tag instead of <button>
 *   onClick  — click handler
 *   children — button label
 */
export default function Button({ variant = 'primary', size = 'default', href, onClick, children, style }) {
  const classes = [
    'btn',
    variant === 'outline' ? 'btn-outline' : 'btn-primary',
    size === 'large' ? 'btn-large' : '',
  ].filter(Boolean).join(' ')

  if (href) {
    return <a href={href} className={classes} style={style}>{children}</a>
  }
  return (
    <button className={classes} onClick={onClick} style={style}>
      {children}
    </button>
  )
}
