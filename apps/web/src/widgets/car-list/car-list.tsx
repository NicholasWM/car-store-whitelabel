import { useEffect, useState } from "react";
import type { CarFilters } from "@cs/shared";
import { CarCard, carApi, useCars } from "../../entities/car/index.js";
import { FilterBar } from "../../features/car-filter/index.js";
import { EmptyState, Spinner } from "../../shared/index.js";

export function CarListWidget() {
  const [filters, setFilters] = useState<CarFilters>({ status: "available", sort: "newest" });
  const { data: cars, loading, error } = useCars(filters);
  const [makes, setMakes] = useState<string[]>([]);

  useEffect(() => {
    carApi.makes().then(setMakes).catch(() => setMakes([]));
  }, []);

  return (
    <section id="estoque" className="section carlist">
      <div className="carlist__head">
        <h2>Estoque em destaque</h2>
        <p>Escolha o carro dos seus sonhos entre as unidades em estoque.</p>
      </div>
      <FilterBar makes={makes} value={filters} onChange={setFilters} />
      {loading ? (
        <Spinner label="Carregando veículos…" />
      ) : error ? (
        <EmptyState title="Não foi possível carregar o estoque" description={error} />
      ) : cars && cars.length > 0 ? (
        <div className="grid">
          {cars.map((car) => <CarCard key={car.id} car={car} />)}
        </div>
      ) : (
        <EmptyState title="Nenhum veículo encontrado" description="Ajuste os filtros para ver mais opções." />
      )}
    </section>
  );
}
