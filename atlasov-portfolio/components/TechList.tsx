export default function TechList({ items, label }: { items: string[]; label: string }) {
  if (items.length === 0) return null;
  return (
    <p className="text-[0.95rem] text-muted">
      <span className="sr-only">{label}: </span>
      {items.join(", ")}
    </p>
  );
}
