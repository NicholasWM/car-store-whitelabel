import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "ghost" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({ variant = "primary", className, type, ...rest }: ButtonProps) {
  const cls = "ui-btn ui-btn--" + variant + (className ? " " + className : "");
  return <button type={type ?? "button"} className={cls} {...rest} />;
}
