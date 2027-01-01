import s from "./price-bars.module.css";

export type Price = { name: string; detail?: string; usd: number; digits?: number };

/** One bar for each price, all on one scale. Ours starts at zero, so it is a dot. */
export function PriceBars({ title, unit, ours, others }: { title: string; unit: string; ours: Price; others: Price[] }) {
  const most = Math.max(...others.map(({ usd }) => usd));
  return (
    <figure className={s.chart}>
      <figcaption><span>{title}</span><span>{unit}</span></figcaption>
      <ol>
        {[ours, ...others].map((price, index) => (
          <li key={price.name + price.detail} data-ours={price === ours || undefined} style={{ "--share": `${price.usd / most * 100}%`, "--nth": index } as React.CSSProperties}>
            <span className={s.name}>{price.name}{price.detail && <small>{price.detail}</small>}</span>
            <span className={s.track} aria-hidden><span><i /></span></span>
            <strong>${price.usd === 0 ? "0" : price.usd.toFixed(price.digits ?? 2)}</strong>
          </li>
        ))}
      </ol>
    </figure>
  );
}
