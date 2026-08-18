import { useState } from "react";
import { useBrand } from "../../entities/brand/index.js";
import { BrandSettingsForm } from "../../features/brand-settings/index.js";
import { EmptyState, Spinner } from "../../shared/index.js";
import { StockManager } from "../../widgets/stock-manager/index.js";

type Tab = "stock" | "brand";

export function AdminPage() {
  const [tab, setTab] = useState<Tab>("stock");
  const { brand, loading, error } = useBrand();

  return (
    <div className="section admin">
      <div className="admin__head">
        <h2>Painel da loja</h2>
        <p>Gerencie o estoque e a identidade visual da sua white label.</p>
      </div>
      <div className="tabs" role="tablist" aria-label="Seções do painel">
        <button role="tab" aria-selected={tab === "stock"} className={"tab" + (tab === "stock" ? " is-active" : "")} onClick={() => setTab("stock")}>
          Estoque
        </button>
        <button role="tab" aria-selected={tab === "brand"} className={"tab" + (tab === "brand" ? " is-active" : "")} onClick={() => setTab("brand")}>
          Marca &amp; White Label
        </button>
      </div>
      {tab === "stock" ? (
        <StockManager />
      ) : loading ? (
        <Spinner label="Carregando marca…" />
      ) : brand ? (
        <BrandSettingsForm />
      ) : (
        <EmptyState title="Marca indisponível" description={error ?? "Verifique se a API está no ar."} />
      )}
    </div>
  );
}
