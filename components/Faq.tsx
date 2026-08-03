export type FaqItem = { question: string; answer: string };

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <details className="faq-item" key={item.question} open={index === 0}>
          <summary><span>{String(index + 1).padStart(2, "0")}</span>{item.question}<i /></summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
