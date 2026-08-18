export function Spinner({ label = "Carregando…" }: { label?: string }) {
  return (
    <div className="ui-spinner" role="status" aria-live="polite">
      <span className="ui-spinner__dot" />
      <span>{label}</span>
    </div>
  );
}
