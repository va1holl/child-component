import Section from "./components/Section";
import ProductCard from "./components/ProductCard";
import Banner from "./components/Banner";
import { BuyButton, NewBadge, Pager, PromoNav } from "./components/ui";

const IMGS = {
  promoTop: "/stats/1.png",
  promoPhone: "/stats/2.png",
  p1: "/stats/3.png",
  p2: "/stats/4.png",
  p3: "/stats/5.png",
  p4: "/stats/6.png",
  p5: "/stats/7.png",
  p6: "/stats/8.png",
  promoBottom: "/stats/9.png",
  bottomRight: "/stats/10.png"
};

const products = [
  { img: IMGS.p1, title: "Ноутбук MSI Raider 18 HX AI A2XWJG (A2XWJG-069US)...", price: "245 299", currency: "грн" },
  { img: IMGS.p2, title: "Окуляри віртуальної реальності Pico (4 Ultra 12/256GB)...", price: "46 999", currency: "грн" },
  { img: IMGS.p3, title: "Смартфон Samsung Galaxy A56 5G 8/128GB Awesome...", price: "17 049", currency: "грн" },
  { img: IMGS.p4, title: "Смартфон Nothing Phone (3) 12/256GB (Black)", price: "30 349", currency: "грн" },
  { img: IMGS.p5, title: "Ноутбук HP OMEN 17z-dB000 Black (930E6AV)", price: "47 149", currency: "грн" },
  { img: IMGS.p6, title: "Apple Watch Ultra 3 GPS + Cellular 49mm Natural Tit...", price: "43 299", currency: "грн" }
];

export default function App() {
  return (
    <div className="container">
      <div className="top">
        <Banner img={IMGS.promoTop} align="left" />
        <div className="side-card">
          <img className="phone" src={IMGS.promoPhone} alt="" />
          <div className="side-info">
            <div className="side-title">Apple iPhone 16 Pro Max 256GB (Natural Titanium)</div>
            <div className="side-price">56 699 грн</div>
            <button className="btn-buy">Купити</button>
          </div>
          <div className="side-nav"><PromoNav /></div>
        </div>
      </div>

      <Section title="Новинки" RightAddon={Pager}>
        <div className="grid">
          {products.map((p) => (
            <ProductCard
              key={p.title}
              img={p.img}
              title={p.title}
              price={p.price}
              currency={p.currency}
              Badge={NewBadge}
              Action={BuyButton}
            />
          ))}
        </div>
      </Section>

      <div className="bottom">
        <Banner img={IMGS.promoBottom} align="left" />
        <div className="side-card">
          <img className="phone" src={IMGS.bottomRight} alt="" />
          <div className="side-info">
            <div className="side-title">Смартфон Samsung Galaxy Fold7 12/512GB Silver Shadow</div>
            <div className="stock-out">Немає в наявності</div>
            <button className="btn-pre">Замовлення</button>
          </div>
          <div className="side-nav"><PromoNav /></div>
        </div>
      </div>
    </div>
  );
}
