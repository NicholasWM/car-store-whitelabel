import { useParams } from "react-router-dom";
import { CarDetailView } from "../../widgets/car-detail/index.js";
import { EmptyState } from "../../shared/index.js";

export function CarDetailPage() {
  const { id } = useParams();
  const num = Number(id);
  if (id === undefined || !Number.isInteger(num) || num <= 0) {
    return (
      <div className="section">
        <EmptyState title="Endereço inválido" description="Use o formato /car/:id para ver um veículo." />
      </div>
    );
  }
  return <CarDetailView id={num} />;
}
