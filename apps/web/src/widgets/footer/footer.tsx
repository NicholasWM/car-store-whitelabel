import { useBrand } from "../../entities/brand/index.js";

export function Footer() {
  const { brand } = useBrand();
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <strong>{brand?.name ?? "Loja de Carros"}</strong>
          {brand?.address ? <div>{brand.address}</div> : null}
        </div>
        <div>{brand?.phone ?? ""}{brand?.email ? " · " + brand.email : ""}</div>
        <div className="footer__copy">
          © {new Date().getFullYear()} {brand?.name ?? ""} — White label com Express, React (FSD) e SQLite.
        </div>
      </div>
    </footer>
  );
}
