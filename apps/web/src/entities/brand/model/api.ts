import type { Brand, BrandInput } from "@cs/shared";
import { api } from "../../../shared/index.js";

export const brandApi = {
  get: () => api.get<Brand>("/brand"),
  save: (input: BrandInput) => api.put<Brand>("/brand", input),
};
