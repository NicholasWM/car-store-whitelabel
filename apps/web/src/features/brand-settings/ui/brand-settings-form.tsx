import { useState } from "react";
import type { FormEvent } from "react";
import type { Brand, BrandInput } from "@cs/shared";
import { useBrand } from "../../../entities/brand/index.js";
import { Button, Field, Input, isValidHex } from "../../../shared/index.js";

function base(b: Brand | null): BrandInput {
  return b
    ? { name: b.name, tagline: b.tagline, primary_color: b.primary_color, phone: b.phone, email: b.email, address: b.address, whatsapp: b.whatsapp }
    : {};
}

export function BrandSettingsForm() {
  const { brand, saveBrand } = useBrand();
  const [form, setForm] = useState<BrandInput>(() => base(brand));
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  if (!brand) return null;

  const patch = (p: Partial<BrandInput>) => { setMsg(null); setForm((f) => ({ ...f, ...p })); };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const next: BrandInput = { ...form };
    if (next.name !== undefined) next.name = next.name.trim();
    if (next.primary_color && !isValidHex(next.primary_color)) {
      setMsg({ ok: false, text: "Cor primária inválida — use o seletor de cor ou hex #rrggbb." });
      return;
    }
    setSaving(true);
    const saved = await saveBrand(next);
    setSaving(false);
    setMsg(
      saved
        ? { ok: true, text: "Marca atualizada! A identidade visual da loja foi aplicada em tempo real." }
        : { ok: false, text: "Falha ao salvar a marca. Verifique se a API está no ar." },
    );
  }

  return (
    <div className="brandsettings">
      <div className="brandsettings__preview">
        <span className="brandsettings__swatch" style={{ background: form.primary_color ?? brand.primary_color }} />
        <div>
          <strong>{form.name || brand.name}</strong>
          <p>{form.tagline || brand.tagline}</p>
        </div>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <Field label="Nome da loja">
          <Input value={form.name ?? ""} onChange={(e) => patch({ name: e.target.value })} required />
        </Field>
        <Field label="Tagline">
          <Input value={form.tagline ?? ""} onChange={(e) => patch({ tagline: e.target.value })} />
        </Field>
        <Field label="Cor primária" hint="Aplicada em botões, header, hero e destaques.">
          <input type="color" className="ui-input ui-color" value={form.primary_color ?? brand.primary_color} onChange={(e) => patch({ primary_color: e.target.value })} />
        </Field>
        <Field label="Telefone">
          <Input value={form.phone ?? ""} onChange={(e) => patch({ phone: e.target.value })} placeholder="(11) 4002-8922" />
        </Field>
        <Field label="E-mail">
          <Input type="email" value={form.email ?? ""} onChange={(e) => patch({ email: e.target.value })} />
        </Field>
        <Field label="WhatsApp">
          <Input value={form.whatsapp ?? ""} onChange={(e) => patch({ whatsapp: e.target.value })} placeholder="(11) 99999-0000" />
        </Field>
        <div className="form__full">
          <Field label="Endereço">
            <Input value={form.address ?? ""} onChange={(e) => patch({ address: e.target.value })} />
          </Field>
        </div>
        <div className="form__actions">
          <Button type="submit" disabled={saving}>{saving ? "Salvando…" : "Aplicar identidade"}</Button>
          {msg ? <span className={"msg " + (msg.ok ? "msg--ok" : "msg--error")}>{msg.text}</span> : null}
        </div>
      </form>
    </div>
  );
}
