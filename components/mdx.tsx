import type { ReactNode } from "react";

export function QA({ q, children }: { q: string; children: ReactNode }) {
  return (
    <section className="qa-block">
      <h2 className="qa-question">
        <span className="q-icon" aria-hidden="true">?</span>
        {q}
      </h2>
      <div className="qa-answer">{children}</div>
    </section>
  );
}

export function Callout({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="callout">
      <span className="callout-label">{label}</span>
      <div className="callout-body">{children}</div>
    </div>
  );
}

export type TakeawayItem = { strong: string; rest: string };

export function Takeaways({ items }: { items: TakeawayItem[] }) {
  return (
    <section className="takeaways" aria-labelledby="takeaways-title">
      <h2 className="takeaways-title" id="takeaways-title">
        Key takeaways
      </h2>
      <div className="takeaway-grid">
        {items.map((item, i) => (
          <div className="takeaway-card" key={item.strong}>
            <span className="takeaway-num" aria-hidden="true">{i + 1}</span>
            <p>
              <strong>{item.strong}</strong>
              {item.rest}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
