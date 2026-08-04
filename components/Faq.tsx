export type FaqItem = { question: string; answer: string };

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <details className="faq-item" key={item.question} open={index === 0}>
          <summary>{item.question}<i /></summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
