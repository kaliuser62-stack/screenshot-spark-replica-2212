import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeOff, LoaderCircle, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { distributions, resolvedDistribution } from "@/lib/linuxhub";
export function AuthForm({ signup = false }: { signup?: boolean }) {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const [distribution, setDistribution] = useState("Ubuntu");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [reset, setReset] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const email = String(form.get("email"));
      const password = String(form.get("password") ?? "");
      if (reset) {
        const { error: err } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (err) throw err;
        setSuccess(true);
      } else if (signup) {
        const distro = resolvedDistribution(distribution, String(form.get("manual") ?? ""));
        if (!distro) throw new Error("Informe sua distribuição.");
        const { data, error: err } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { display_name: String(form.get("name")).trim(), distribution: distro },
          },
        });
        if (err) throw err;
        if (data.session) await navigate({ to: "/painel" });
        else setSuccess(true);
      } else {
        const { error: err } = await supabase.auth.signInWithPassword({ email, password });
        if (err) throw err;
        await navigate({ to: "/painel" });
      }
    } catch (err) {
      setError(
        err instanceof Error && err.message === "Informe sua distribuição."
          ? err.message
          : signup
            ? "Não foi possível criar a conta. Confira os dados e tente novamente."
            : reset
              ? "Não foi possível enviar o e-mail. Tente novamente."
              : "E-mail ou senha inválidos. Confira e tente novamente.",
      );
    } finally {
      setBusy(false);
    }
  }
  if (success)
    return (
      <div className="auth-page container">
        <div className="auth-success">
          <Mail size={40} className="text-primary" />
          <h1>
            Confira seu e-mail<span className="text-primary">.</span>
          </h1>
          <p>
            {reset
              ? "Se houver uma conta para esse endereço, você receberá um link para definir uma nova senha."
              : "Enviamos um link para confirmar seu cadastro. Abra o e-mail e confirme antes de entrar."}
          </p>
          <Button asChild variant="outline">
            <Link to="/auth">
              Voltar para entrar <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    );
  return (
    <div className="auth-page container">
      <div className="auth-intro">
        <div className="eyebrow">
          <span className="status-dot" />
          BEM-VINDO AO SEU UNIVERSO
        </div>
        <h1>
          {reset
            ? "Um novo começo."
            : signup
              ? "A liberdade começa aqui."
              : "Bom ter você de volta."}
        </h1>
        <p>
          {signup
            ? "Seu próximo passo no Linux começa com uma conta feita para você."
            : "Seu Linux, seus comandos e suas preferências esperam por você."}
        </p>
        <div className="auth-terminal">
          <div className="terminal-dots">
            <i />
            <i />
            <i />
            <span>linuxhub — bash</span>
          </div>
          <div>
            <span className="text-primary">❯</span> {signup ? "sudo useradd explorador" : "whoami"}
            <br />
            <span className="terminal-output">
              {signup ? "Uma nova jornada está começando." : "Você faz parte desse universo."}
            </span>
            <br />
            <span className="text-primary">❯</span> <span className="terminal-cursor" />
          </div>
        </div>
        <span className="auth-security">
          <ShieldCheck size={16} />
          Seu perfil é privado. Seus dados são seus.
        </span>
      </div>
      <div className="auth-form-wrap">
        <div className="eyebrow">
          {reset ? "RECUPERAR ACESSO" : signup ? "COMECE SUA JORNADA" : "CONTINUE SUA JORNADA"}
        </div>
        <h2>{reset ? "Recuperar senha" : signup ? "Criar minha conta" : "Entrar no LinuxHub"}</h2>
        <form onSubmit={submit}>
          {signup && !reset && (
            <label>
              Nome
              <input
                name="name"
                placeholder="Como podemos chamar você?"
                required
                maxLength={100}
                autoComplete="name"
              />
            </label>
          )}
          <label>
            E-mail
            <input
              type="email"
              name="email"
              placeholder="voce@exemplo.com"
              required
              autoComplete="email"
            />
          </label>
          {!reset && (
            <label>
              Senha
              <div className="password-field">
                <input
                  type={show ? "text" : "password"}
                  name="password"
                  placeholder={signup ? "No mínimo 8 caracteres" : "Sua senha"}
                  required
                  minLength={signup ? 8 : 1}
                  autoComplete={signup ? "new-password" : "current-password"}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={show ? "Ocultar senha" : "Mostrar senha"}
                  onClick={() => setShow(!show)}
                >
                  {show ? <EyeOff /> : <Eye />}
                </Button>
              </div>
            </label>
          )}
          {signup && !reset && (
            <>
              <label>
                Sua distribuição Linux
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
                    placeholder="Qual distribuição você utiliza?"
                  />
                </label>
              )}
            </>
          )}
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <Button type="submit" disabled={busy} size="lg" className="w-full">
            {busy ? <LoaderCircle className="animate-spin" /> : <ArrowRight />}
            {busy ? "Aguarde…" : reset ? "Enviar link" : signup ? "Criar conta gratuita" : "Entrar"}
          </Button>
        </form>
        {!signup && !reset && (
          <Button
            variant="link"
            className="forgot-button"
            onClick={() => {
              setReset(true);
              setError("");
            }}
          >
            Esqueci minha senha
          </Button>
        )}
        <p className="auth-switch">
          {reset ? (
            <Button variant="link" onClick={() => setReset(false)}>
              Voltar para entrar
            </Button>
          ) : signup ? (
            <>
              Já tem uma conta? <Link to="/auth">Entrar</Link>
            </>
          ) : (
            <>
              Ainda não tem uma conta? <Link to="/cadastro">Criar conta</Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
