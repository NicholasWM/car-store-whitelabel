import { Link, NavLink } from "react-router-dom";
import { useBrand } from "../../entities/brand/index.js";
import { ThemeToggle } from "../../shared/index.js";

export function TopBar() {
  const { brand } = useBrand();
  return (
    <header className="topbar">
      <Link to="/" className="topbar__brand">
        <span className="topbar__logo" aria-hidden="true">🚗</span>
        <span className="topbar__name">{brand?.name ?? "Loja de Carros"}</span>
      </Link>
      <nav className="topbar__nav">
        <NavLink to="/" end className={({ isActive }) => "topbar__link" + (isActive ? " is-active" : "")}>Início</NavLink>
        <NavLink to="/admin" className={({ isActive }) => "topbar__link" + (isActive ? " is-active" : "")}>Painel</NavLink>
      </nav>
      <div className="topbar__right">
        {brand?.phone ? <span className="topbar__phone">{brand.phone}</span> : null}
        <ThemeToggle />
      </div>
    </header>
  );
}
