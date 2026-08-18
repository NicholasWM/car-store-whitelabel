import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Brand, BrandInput } from "@cs/shared";
import { brandApi } from "./api.js";
import { contrastOn } from "../../../shared/index.js";

interface BrandContextValue {
  brand: Brand | null;
  loading: boolean;
  error: string | null;
  saveBrand: (input: BrandInput) => Promise<Brand | null>;
}

const BrandContext = createContext<BrandContextValue | null>(null);

function applyTheme(brand: Brand | null): void {
  const root = document.documentElement;
  if (brand?.primary_color) {
    root.style.setProperty("--brand-primary", brand.primary_color);
    root.style.setProperty("--brand-contrast", contrastOn(brand.primary_color));
  }
  if (brand?.name) document.title = brand.name;
}

export function BrandProvider({ children }: { children: ReactNode }) {
  const [brand, setBrand] = useState<Brand | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    brandApi
      .get()
      .then((data) => { if (alive) { setBrand(data); applyTheme(data); } })
      .catch((err: unknown) => { if (alive) setError(err instanceof Error ? err.message : "Erro ao carregar a marca"); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  const saveBrand = useCallback(async (input: BrandInput) => {
    try {
      const data = await brandApi.save(input);
      setBrand(data);
      applyTheme(data);
      return data;
    } catch {
      return null;
    }
  }, []);

  const value = useMemo(
    () => ({ brand, loading, error, saveBrand }),
    [brand, loading, error, saveBrand],
  );

  return <BrandContext.Provider value={value}>{children}</BrandContext.Provider>;
}

export function useBrand(): BrandContextValue {
  const ctx = useContext(BrandContext);
  if (!ctx) throw new Error("useBrand deve ser usado dentro de <BrandProvider>.");
  return ctx;
}
