import { useState } from "react";
import type { FormEvent } from "react";
import type { Car, CarInput, CarStatus } from "@cs/shared";
import { useCarMutations } from "../../../entities/car/index.js";
import { Button, Field, Input, Select, Textarea } from "../../../shared/index.js";

interface FormState {
  make: string;
  model: string;
  year: string;
  price: string;
  mileage: string;
  fuel: string;
  transmission: string;
  color: string;
  description: string;
  image_url: string;
  status: CarStatus;
}

const EMPTY: FormState = {
  make: "",
  model: "",
  year: String(new Date().getFullYear()),
  price: "",
  mileage: "0",
  fuel: "Flex",
  transmission: "Automática",
  color: "",
  description: "",
  image_url: "/images/car-silver.svg",
  status: "available",
};

function fromCar(car: Car): FormState {
  return {
    make: car.make,
    model: car.model,
    year: String(car.year),
    price: String(car.price),
    mileage: String(car.mileage),
    fuel: car.fuel,
    transmission: car.transmission,
    color: car.color,
    description: car.description,
    image_url: car.image_url,
    status: car.status,
  };
}

interface CarFormProps {
  car?: Car | null;
  onSaved?: (car: Car) => void;
  onCancel?: () => void;
}

export function CarForm({ car, onSaved, onCancel }: CarFormProps) {
  const { pending, error, create, update } = useCarMutations();
  const [form, setForm] = useState<FormState>(() => (car ? fromCar(car) : EMPTY));
  const [saved, setSaved] = useState(false);

  const patch = (p: Partial<FormState>) => { setSaved(false); setForm((f) => ({ ...f, ...p })); };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.make.trim() || !form.model.trim()) return;
    const input: CarInput = {
      make: form.make.trim(),
      model: form.model.trim(),
      year: Number(form.year) || new Date().getFullYear(),
      price: Number(form.price) || 0,
      mileage: Number(form.mileage) || 0,
      fuel: form.fuel,
      transmission: form.transmission,
      color: form.color,
      description: form.description,
      image_url: form.image_url || "/images/car-silver.svg",
      status: form.status,
    };
    const result = car ? await update(car.id, input) : await create(input);
    if (result) { setSaved(true); onSaved?.(result); }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <Field label="Marca">
        <Input value={form.make} onChange={(e) => patch({ make: e.target.value })} placeholder="Fiat, Volkswagen…" required />
      </Field>
      <Field label="Modelo">
        <Input value={form.model} onChange={(e) => patch({ model: e.target.value })} placeholder="Argo Drive 1.3" required />
      </Field>
      <Field label="Ano">
        <Input type="number" min={1950} max={2100} value={form.year} onChange={(e) => patch({ year: e.target.value })} />
      </Field>
      <Field label="Preço (R$)">
        <Input type="number" min={0} step={1000} value={form.price} onChange={(e) => patch({ price: e.target.value })} placeholder="84900" />
      </Field>
      <Field label="Quilometragem">
        <Input type="number" min={0} step={100} value={form.mileage} onChange={(e) => patch({ mileage: e.target.value })} />
      </Field>
      <Field label="Combustível">
        <Select value={form.fuel} onChange={(e) => patch({ fuel: e.target.value })}>
          <option>Flex</option><option>Gasolina</option><option>Diesel</option><option>Elétrico</option><option>Híbrido</option>
        </Select>
      </Field>
      <Field label="Câmbio">
        <Select value={form.transmission} onChange={(e) => patch({ transmission: e.target.value })}>
          <option>Manual</option><option>Automática</option>
        </Select>
      </Field>
      <Field label="Cor">
        <Input value={form.color} onChange={(e) => patch({ color: e.target.value })} placeholder="Prata" />
      </Field>
      <Field label="Status">
        <Select value={form.status} onChange={(e) => patch({ status: e.target.value as CarStatus })}>
          <option value="available">Disponível</option>
          <option value="reserved">Reservado</option>
          <option value="sold">Vendido</option>
        </Select>
      </Field>
      <Field label="Imagem (URL)">
        <Input value={form.image_url} onChange={(e) => patch({ image_url: e.target.value })} placeholder="/images/car-silver.svg" />
      </Field>
      <div className="form__full">
        <Field label="Descrição">
          <Textarea value={form.description} onChange={(e) => patch({ description: e.target.value })} placeholder="Detalhes do veículo, histórico, opcionais…" />
        </Field>
      </div>
      <div className="form__actions">
        <Button type="submit" disabled={pending}>{pending ? "Salvando…" : car ? "Salvar alterações" : "Adicionar ao estoque"}</Button>
        {onCancel ? <Button variant="ghost" type="button" onClick={onCancel}>Cancelar</Button> : null}
        {saved ? <span className="msg msg--ok">Salvo com sucesso!</span> : null}
        {error ? <span className="msg msg--error">{error}</span> : null}
      </div>
    </form>
  );
}
