export function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 text-muted">
      {items.map((item) => (
        <li key={item} className="rounded-lg border border-line px-3 py-2">
          {item}
        </li>
      ))}
    </ul>
  )
}
