import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/linuxhub";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/reset-password")({
  head: () => pageHead("Redefinir senha", "Defina uma nova senha para sua conta LinuxHub."),
  component: Reset,
});
function Reset() {
  const [valid, setValid] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    if (hash.get("type") === "recovery") {
      void supabase.auth.getUser().then(({ data }) => setValid(!!data.user));
    }
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password"));
    if (password !== form.get("confirm")) {
      setMessage("As senhas não coincidem.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) setMessage("Não foi possível redefinir sua senha. Solicite um novo link.");
    else setDone(true);
  }
  return (
    <div className="container auth-page reset-page">
      <div className="auth-form-wrap">
        <h1>
          Redefinir senha<span className="text-primary">.</span>
        </h1>
        {done ? (
          <>
            <p>Senha atualizada com sucesso.</p>
            <Button asChild>
              <Link to="/auth">Entrar</Link>
            </Button>
          </>
        ) : valid ? (
          <form onSubmit={submit}>
            <label>
              Nova senha
              <input
                type="password"
                name="password"
                minLength={8}
                required
                autoComplete="new-password"
              />
            </label>
            <label>
              Confirme a senha
              <input
                type="password"
                name="confirm"
                minLength={8}
                required
                autoComplete="new-password"
              />
            </label>
            {message && (
              <p role="alert" className="form-error">
                {message}
              </p>
            )}
            <Button disabled={busy} type="submit">
              {busy ? "Salvando…" : "Salvar nova senha"}
            </Button>
          </form>
        ) : (
          <>
            <p>Abra esta página pelo link de recuperação enviado ao seu e-mail.</p>
            <Button asChild variant="outline">
              <Link to="/auth">Voltar para entrar</Link>
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
