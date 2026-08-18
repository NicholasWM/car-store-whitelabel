import { useCallback, useEffect, useState } from "react";
import type { Car } from "@cs/shared";
import { STATUS_LABEL, STATUS_TONE, carApi, useCarMutations } from "../../entities/car/index.js";
import { CarForm } from "../../features/car-form/index.js";
import { Badge, Button, EmptyState, Spinner, formatBRL } from "../../shared/index.js";

export function StockManager() {
  const [cars, setCars] = useState<Car[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Car | null>(null);
  const [creating, setCreating] = useState(false);
  const { remove } = useCarMutations();

  const reload = useCallback(() => {
    setLoading(true);
    carApi
      .list({ status: "all", sort: "newest" })
      .then(setCars)
      .catch(() => setCars([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { reload(); }, [reload]);

  async function handleDelete(car: Car) {
    if (!window.confirm("Remover " + car.make + " " + car.model + " do estoque?")) return;
    const ok = await remove(car.id);
    if (ok) reload();
  }

  const formOpen = creating || editing != null;

  return (
    <div className="stock">
      <div className="stock__head">
        <div>
          <h2>Estoque</h2>
          <p>Gerencie os veículos da loja: adicione, edite e remova unidades.</p>
        </div>
        {!formOpen ? <Button onClick={() => { setCreating(true); setEditing(null); }}>+ Adicionar carro</Button> : null}
      </div>

      {formOpen ? (
        <CarForm
          key={editing ? "edit-" + editing.id : "create"}
          car={editing}
          onSaved={() => { setCreating(false); setEditing(null); reload(); }}
          onCancel={() => { setCreating(false); setEditing(null); }}
        />
      ) : null}

      {loading ? (
        <Spinner label="Carregando estoque…" />
      ) : cars && cars.length > 0 ? (
        <div className="tablewrap">
          <table className="table">
            <thead>
              <tr><th>Veículo</th><th>Ano</th><th>Preço</th><th>Km</th><th>Status</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {cars.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div className="stock__name">
                      <img src={c.image_url} alt="" className="stock__thumb" />
                      <div>
                        <strong>{c.make} {c.model}</strong>
                        <br />
                        <small>{c.fuel} · {c.transmission}</small>
                      </div>
                    </div>
                  </td>
                  <td>{c.year}</td>
                  <td>{formatBRL(c.price)}</td>
                  <td>{c.mileage.toLocaleString("pt-BR")} km</td>
                  <td><Badge tone={STATUS_TONE[c.status]}>{STATUS_LABEL[c.status]}</Badge></td>
                  <td>
                    <div className="stock__actions">
                      <Button variant="ghost" onClick={() => { setEditing(c); setCreating(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Editar</Button>
                      <Button variant="danger" onClick={() => handleDelete(c)}>Excluir</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState title="Estoque vazio" description="Adicione o primeiro carro da loja." />
      )}
    </div>
  );
}
