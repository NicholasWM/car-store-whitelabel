import { useBrand } from "../../entities/brand/index.js";

export function Hero() {
  const { brand } = useBrand();
  return (
    <section className="hero">
      <div className="hero__inner">
        <span className="hero__kicker">White label · Revenda de veículos</span>
        <h1 className="hero__title">{brand?.tagline ?? "Seu próximo carro está aqui."}</h1>
        <p className="hero__sub">Seminovos com procedência, garantia e condições especiais de financiamento.</p>
        <a href="#estoque" className="hero__cta">Ver estoque</a>
      </div>
    </section>
  );
}
