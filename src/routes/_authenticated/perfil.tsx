import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { UserRound, Cpu, Palette, Save, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { profileOptions } from "@/lib/profile-query";
import { saveProfile } from "@/lib/profile.functions";
import { distributions, pageHead, resolvedDistribution } from "@/lib/linuxhub";
import { ProfileTheme } from "@/components/linuxhub/theme";
export const Route = createFileRoute("/_authenticated/perfil")({
  loader: ({ context }) => context.queryClient.ensureQueryData(profileOptions),
  head: () =>
    pageHead("Meu perfil", "Personalize sua distribuição, seu hardware e a aparência do LinuxHub."),
  component: Profile,
});
function Profile() {
  const { data } = useSuspenseQuery(profileOptions);
  const queryClient = useQueryClient();
  const save = useServerFn(saveProfile);
  const [busy, setBusy] = useState(false);
  const [distribution, setDistribution] = useState(
    distributions.includes(data.distribution) ? data.distribution : "Outra",
  );
  const [theme, setTheme] = useState(data.theme);
  const [color, setColor] = useState(data.custom_color);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    try {
      const profile = await save({
        data: {
          display_name: String(form.get("display_name") ?? ""),
          distribution: resolvedDistribution(distribution, String(form.get("manual") ?? "")),
          processor: String(form.get("processor") ?? ""),
          ram: String(form.get("ram") ?? ""),
          storage: String(form.get("storage") ?? ""),
          gpu: String(form.get("gpu") ?? ""),
          theme:
            theme === "custom" ? "custom" : theme === "distribution" ? "distribution" : "default",
          custom_color: color,
        },
      });
      queryClient.setQueryData(profileOptions.queryKey, profile);
      toast.success("Perfil e aparência salvos.");
    } catch {
      toast.error("Não foi possível salvar. Confira os campos e tente novamente.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="container page-content profile-page">
      <ProfileTheme />
      <div className="eyebrow">DO SEU JEITO</div>
      <h1>
        Meu perfil<span className="text-primary">.</span>
      </h1>
      <p className="page-subtitle">Seu Linux. Seu computador. Suas cores.</p>
      <form onSubmit={submit} className="profile-form">
        <section className="form-section">
          <h2>
            <UserRound />
            Informações pessoais
          </h2>
          <div className="form-grid">
            <label>
              Nome
              <input
                name="display_name"
                defaultValue={data.display_name}
                required
                maxLength={100}
              />
            </label>
            <label>
              Distribuição Linux
              <select value={distribution} onChange={(e) => setDistribution(e.target.value)}>
                {distributions.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </label>
            {distribution === "Outra" && (
              <label>
                Nome da distribuição
                <input
                  name="manual"
                  required
                  maxLength={100}
                  defaultValue={data.distribution === "Outra" ? "" : data.distribution}
                />
              </label>
            )}
          </div>
        </section>
        <section className="form-section">
          <h2>
            <Cpu />
            Seu computador <span className="optional">opcional</span>
          </h2>
          <div className="form-grid">
            {(
              [
                { key: "processor", label: "Processador", placeholder: "Ex.: AMD Ryzen 5 5600" },
                { key: "ram", label: "Memória RAM", placeholder: "Ex.: 16 GB" },
                { key: "storage", label: "Armazenamento", placeholder: "Ex.: SSD 512 GB" },
                { key: "gpu", label: "Placa de vídeo", placeholder: "Ex.: NVIDIA RTX 3060" },
              ] as const
            ).map((field) => (
              <label key={field.key}>
                {field.label}
                <input
                  name={field.key}
                  defaultValue={data[field.key]}
                  placeholder={field.placeholder}
                  maxLength={100}
                />
              </label>
            ))}
          </div>
        </section>
        <section className="form-section">
          <h2>
            <Palette />
            Aparência
          </h2>
          <div className="theme-options">
            {[
              { value: "default", label: "LinuxHub", color: "default" },
              { value: "distribution", label: "Minha distribuição", color: "blue" },
              { value: "custom", label: "Cor personalizada", color: "purple" },
            ].map((t) => (
              <label
                className={theme === t.value ? "theme-option selected" : "theme-option"}
                key={t.value}
              >
                <input
                  type="radio"
                  name="theme"
                  value={t.value}
                  checked={theme === t.value}
                  onChange={() => setTheme(t.value)}
                />
                <span className={`swatch swatch-${t.color}`} />
                {t.label}
              </label>
            ))}
          </div>
          {theme === "custom" && (
            <label className="color-label">
              Escolha sua cor
              <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
              <span className="font-mono">{color}</span>
            </label>
          )}
        </section>
        <Button type="submit" size="lg" disabled={busy}>
          {busy ? <LoaderCircle className="animate-spin" /> : <Save />}
          {busy ? "Salvando…" : "Salvar alterações"}
        </Button>
      </form>
    </div>
  );
}
