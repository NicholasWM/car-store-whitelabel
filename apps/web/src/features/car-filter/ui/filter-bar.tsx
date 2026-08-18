import type { CarFilters, CarSort } from "@cs/shared";
import { Button, Input, Select } from "../../../shared/index.js";

interface FilterBarProps {
  makes: string[];
  value: CarFilters;
  onChange: (filters: CarFilters) => void;
}

export function FilterBar({ makes, value, onChange }: FilterBarProps) {
  const patch = (p: Partial<CarFilters>) => onChange({ ...value, ...p });

  return (
    <div className="filterbar">
      <div className="filterbar__main">
        <Input placeholder="Buscar por marca ou modelo…" value={value.search ?? ""} onChange={(e) => patch({ search: e.target.value || undefined })} />
        <Select value={value.make ?? ""} onChange={(e) => patch({ make: e.target.value || undefined })}>
          <option value="">Todas as marcas</option>
          {makes.map((m) => <option key={m} value={m}>{m}</option>)}
        </Select>
        <Input type="number" min={0} placeholder="Preço mín." value={value.minPrice ?? ""} onChange={(e) => patch({ minPrice: e.target.value === "" ? undefined : Number(e.target.value) })} />
        <Input type="number" min={0} placeholder="Preço máx." value={value.maxPrice ?? ""} onChange={(e) => patch({ maxPrice: e.target.value === "" ? undefined : Number(e.target.value) })} />
        <Select value={value.status ?? "all"} onChange={(e) => patch({ status: e.target.value as CarFilters["status"] })}>
          <option value="all">Todos os status</option>
          <option value="available">Disponível</option>
          <option value="reserved">Reservado</option>
          <option value="sold">Vendido</option>
        </Select>
        <Select value={value.sort ?? "newest"} onChange={(e) => patch({ sort: e.target.value as CarSort })}>
          <option value="newest">Mais recentes</option>
          <option value="price_asc">Menor preço</option>
          <option value="price_desc">Maior preço</option>
          <option value="year_desc">Ano (recente)</option>
          <option value="mileage_asc">Menor km</option>
        </Select>
        <Button variant="ghost" onClick={() => onChange({ status: "available", sort: "newest" })}>Limpar</Button>
      </div>
    </div>
  );
}
