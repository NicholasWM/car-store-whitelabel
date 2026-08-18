export function formatBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(value);
}

export function formatMileage(km: number): string {
  return new Intl.NumberFormat("pt-BR").format(km) + " km";
}

export function whatsappLink(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  const withCountry = digits.startsWith("55") ? digits : "55" + digits;
  return "https://wa.me/" + withCountry;
}

export function telLink(phone: string): string {
  return "tel:" + phone.replace(/[^\d+]/g, "");
}
