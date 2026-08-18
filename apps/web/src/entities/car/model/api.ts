import type { Car, CarFilters, CarInput } from "@cs/shared";
import { api } from "../../../shared/index.js";

function toQuery(filters?: CarFilters): string {
  if (!filters) return "";
  const params = new URLSearchParams();
  if (filters.search) params.set("search", filters.search);
  if (filters.make) params.set("make", filters.make);
  if (filters.minPrice != null) params.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice != null) params.set("maxPrice", String(filters.maxPrice));
  if (filters.status && filters.status !== "all") params.set("status", filters.status);
  if (filters.sort && filters.sort !== "newest") params.set("sort", filters.sort);
  const qs = params.toString();
  return qs ? "?" + qs : "";
}

export const carApi = {
  list: (filters?: CarFilters) => api.get<Car[]>("/cars" + toQuery(filters)),
  makes: () => api.get<string[]>("/cars/makes"),
  get: (id: number) => api.get<Car>("/cars/" + id),
  create: (input: CarInput) => api.post<Car>("/cars", input),
  update: (id: number, input: CarInput) => api.put<Car>("/cars/" + id, input),
  remove: (id: number) => api.del<{ ok: boolean }>("/cars/" + id),
};
