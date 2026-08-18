import type { CarStatus } from "@cs/shared";

export const STATUS_LABEL: Record<CarStatus, string> = {
  available: "Disponível",
  reserved: "Reservado",
  sold: "Vendido",
};

export const STATUS_TONE: Record<CarStatus, "success" | "warning" | "danger"> = {
  available: "success",
  reserved: "warning",
  sold: "danger",
};
