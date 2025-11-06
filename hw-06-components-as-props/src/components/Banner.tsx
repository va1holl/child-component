import type { JSX } from "react";

type Props = {
  img: string;
  title?: string;
  price?: string;
  cta?: string;
  align?: "left" | "right";
  RightIcon?: () => JSX.Element;
};

export default function Banner({ img, title, price, cta, align = "right", RightIcon }: Props) {
  return (
    <div className="promo">
      <img className="promo-img" src={img} alt="" referrerPolicy="no-referrer" />
      <div className={`promo-info ${align === "right" ? "to-right" : "to-left"}`}>
        {title ? <div className="promo-title">{title}</div> : null}
        {price ? <div className="promo-price">{price} грн</div> : null}
        {cta ? <button className="promo-btn">{cta}</button> : null}
      </div>
      {RightIcon ? <div className="promo-arrows"><RightIcon /></div> : null}
    </div>
  );
}
