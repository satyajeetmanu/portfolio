type ActionProps = {
  href: string
  children: string
  primary?: boolean
  download?: boolean
}

export function Action({ href, children, primary, download }: ActionProps) {
  const style = primary
    ? 'bg-accent text-ink hover:bg-paper'
    : 'border border-line text-paper hover:border-accent'
  return (
    <a href={href} download={download} className={`group inline-flex min-h-11 items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-bold motion-safe:transition-colors ${style}`}>
      {children}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor"
        strokeWidth="1.5" aria-hidden="true"
        className="motion-safe:transition-transform motion-safe:group-hover:scale-110">
        <path d={download || href.startsWith('#') ? 'M8 2v12m-5-5 5 5 5-5' : 'M3 13 13 3M3 3h10v10'} />
      </svg>
    </a>
  )
}
