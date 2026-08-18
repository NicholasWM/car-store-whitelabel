import { useBrand } from "../../entities/brand/index.js";
import { telLink, whatsappLink } from "../../shared/index.js";

export function ContactCta() {
  const { brand } = useBrand();
  if (!brand) return null;
  return (
    <section className="cta">
      <div className="cta__inner">
        <div>
          <h2>Interessado em um desses carros?</h2>
          <p>Fale com a {brand.name} — atendimento rápido e sem burocracia.</p>
        </div>
        <div className="cta__actions">
          {brand.whatsapp ? (
            <a className="ui-btn ui-btn--primary" href={whatsappLink(brand.whatsapp)} target="_blank" rel="noreferrer">
              WhatsApp: {brand.whatsapp}
            </a>
          ) : null}
          {brand.phone ? (
            <a className="ui-btn ui-btn--ghost" href={telLink(brand.phone)}>Ligar: {brand.phone}</a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
