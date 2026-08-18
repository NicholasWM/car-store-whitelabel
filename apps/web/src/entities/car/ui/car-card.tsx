import { Link } from "react-router-dom";
import type { Car } from "@cs/shared";
import { Badge, formatBRL, formatMileage } from "../../../shared/index.js";
import { STATUS_LABEL, STATUS_TONE } from "./status.js";

export function CarCard({ car }: { car: Car }) {
  return (
    <Link to={"/car/" + car.id} className="card">
      <div className="card__media">
        <img src={car.image_url} alt={car.make + " " + car.model} loading="lazy" />
      </div>
      <div className="card__body">
        <div className="card__top">
          <h3 className="card__title">{car.make} {car.model}</h3>
          <Badge tone={STATUS_TONE[car.status]}>{STATUS_LABEL[car.status]}</Badge>
        </div>
        <p className="card__specs">{car.year} · {formatMileage(car.mileage)} · {car.fuel} · {car.transmission}</p>
        <div className="card__bottom">
          <span className="card__price">{formatBRL(car.price)}</span>
          <span className="card__cta">Ver detalhes →</span>
        </div>
      </div>
    </Link>
  );
}
