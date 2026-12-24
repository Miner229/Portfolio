export default function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="max-w-[40rem] list-disc space-y-2 pl-5 marker:text-field">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}
