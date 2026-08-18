import { Link } from "react-router-dom";
import { STATUS_LABEL, STATUS_TONE, useCar } from "../../entities/car/index.js";
import { useBrand } from "../../entities/brand/index.js";
import { Badge, EmptyState, Spinner, formatBRL, formatMileage, telLink, whatsappLink } from "../../shared/index.js";

export function CarDetailView({ id }: { id: number }) {
  const { data: car, loading, error } = useCar(id);
  const { brand } = useBrand();

  if (loading) {
    return (
      <div className="section">
        <Spinner label="Carregando veículo…" />
      </div>
    );
  }

  if (error || !car) {
    return (
      <div className="section">
        <EmptyState title="Veículo não encontrado" description={error ?? "Este anúncio pode ter sido removido."} />
        <div style={{ marginTop: 16 }}>
          <Link to="/" className="ui-btn ui-btn--ghost">← Voltar ao estoque</Link>
        </div>
      </div>
    );
  }

  const specs: [string, string][] = [
    ["Ano", String(car.year)],
    ["Quilometragem", formatMileage(car.mileage)],
    ["Combustível", car.fuel],
    ["Câmbio", car.transmission],
    ["Cor", car.color || "—"],
    ["Status", STATUS_LABEL[car.status]],
  ];

  return (
    <section className="section detail">
      <Link to="/" className="detail__back">← Voltar ao estoque</Link>
      <div className="detail__grid">
        <div className="detail__media">
          <img src={car.image_url} alt={car.make + " " + car.model} />
        </div>
        <div className="detail__info">
          <div className="detail__head">
            <h1>{car.make} {car.model}</h1>
            <Badge tone={STATUS_TONE[car.status]}>{STATUS_LABEL[car.status]}</Badge>
          </div>
          {car.description ? <p className="detail__desc">{car.description}</p> : null}
          <dl className="detail__specs">
            {specs.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="detail__price">{formatBRL(car.price)}</div>
          <div className="detail__actions">
            {brand?.whatsapp ? (
              <a className="ui-btn ui-btn--primary" href={whatsappLink(brand.whatsapp)} target="_blank" rel="noreferrer">
                Chamar no WhatsApp
              </a>
            ) : null}
            {brand?.phone ? (
              <a className="ui-btn ui-btn--ghost" href={telLink(brand.phone)}>Ligar: {brand.phone}</a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
