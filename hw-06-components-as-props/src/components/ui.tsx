export function NewBadge() {
  return <span className="badge">NEW</span>;
}

export function BuyButton({ label }: { label: string }) {
  return <button className="btn-buy">{label}</button>;
}

export function Pager() {
  return (
    <div className="pager">
      <button className="pg">‹</button>
      <button className="pg">›</button>
    </div>
  );
}

export function PromoNav() {
  return (
    <div className="promo-nav">
      <button className="pg">‹</button>
      <button className="pg">›</button>
    </div>
  );
}
