import type { ComponentType } from "react";

type ActionProps = { label: string };
type BadgeProps = {};

type Props = {
  img: string;
  title: string;
  price: string;
  currency: string;
  Badge?: ComponentType<BadgeProps>;
  Action?: ComponentType<ActionProps>;
};

export default function ProductCard({ img, title, price, currency, Badge, Action }: Props) {
  return (
    <article className="card">
      <div className="card-top">{Badge ? <Badge /> : null}</div>
      <div className="card-img"><img src={img} alt={title} referrerPolicy="no-referrer" /></div>
      <h3 className="card-title">{title}</h3>
      <div className="card-price">
        <span className="num">{price}</span>&nbsp;<span className="cur">{currency}</span>
      </div>
      {Action ? <Action label="Купити" /> : null}
    </article>
  );
}
