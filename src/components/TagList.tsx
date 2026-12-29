export function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2">
          <span className="h-1 w-1 rounded-full bg-accent" />{item}
        </li>
      ))}
    </ul>
  )
}
