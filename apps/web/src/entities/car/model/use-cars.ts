import { useEffect, useState } from "react";
import type { Car, CarFilters, CarInput } from "@cs/shared";
import { carApi } from "./api.js";

interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

const messageOf = (err: unknown): string => (err instanceof Error ? err.message : "Erro inesperado");

export function useCars(filters?: CarFilters) {
  const [state, setState] = useState<AsyncState<Car[]>>({ data: null, loading: true, error: null });
  const key = JSON.stringify(filters ?? {});

  useEffect(() => {
    let alive = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    carApi
      .list(filters)
      .then((data) => { if (alive) setState({ data, loading: false, error: null }); })
      .catch((err: unknown) => { if (alive) setState({ data: null, loading: false, error: messageOf(err) }); });
    return () => { alive = false; };
  }, [key]);

  return state;
}

export function useCar(id: number | null) {
  const [state, setState] = useState<AsyncState<Car>>({ data: null, loading: true, error: null });

  useEffect(() => {
    if (id == null) {
      setState({ data: null, loading: false, error: "Carro não informado" });
      return;
    }
    let alive = true;
    setState({ data: null, loading: true, error: null });
    carApi
      .get(id)
      .then((data) => { if (alive) setState({ data, loading: false, error: null }); })
      .catch((err: unknown) => { if (alive) setState({ data: null, loading: false, error: messageOf(err) }); });
    return () => { alive = false; };
  }, [id]);

  return state;
}

export function useCarMutations() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run<T>(fn: () => Promise<T>): Promise<T | null> {
    setPending(true);
    setError(null);
    try {
      return await fn();
    } catch (err) {
      setError(messageOf(err));
      return null;
    } finally {
      setPending(false);
    }
  }

  return {
    pending,
    error,
    create: (input: CarInput) => run(() => carApi.create(input)),
    update: (id: number, input: CarInput) => run(() => carApi.update(id, input)),
    remove: (id: number) => run(() => carApi.remove(id)),
  };
}
