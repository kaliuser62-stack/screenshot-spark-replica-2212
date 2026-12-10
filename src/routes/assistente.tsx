import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { Bot, LoaderCircle, Send, Sparkles, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useSession } from "@/components/linuxhub/session";
import { askLinuxAssistant } from "@/lib/assistant.functions";
import { pageHead } from "@/lib/linuxhub";

type Message = { role: "user" | "assistant"; content: string };

const suggestions = [
  "Como instalo um programa na minha distro?",
  "O que faz o comando chmod?",
  "Como descubro o que está ocupando espaço no disco?",
];

export const Route = createFileRoute("/assistente")({
  head: () =>
    pageHead("Assistente Linux", "Tire dúvidas sobre Linux com um assistente de IA."),
  component: Assistant,
});

function Assistant() {
  const { user, loading } = useSession();

  if (loading) {
    return (
      <div className="container page-content assistant-page">
        <div className="eyebrow"><Sparkles size={15} /> SEU GUIA DE LINUX</div>
        <h1>Assistente Linux<span className="text-primary">.</span></h1>
        <p className="page-subtitle">Carregando sua sessão…</p>
      </div>
    );
  }

  return user ? <LinuxAssistant /> : <AssistantLoginPrompt />;
}

function AssistantLoginPrompt() {
  return (
    <div className="container page-content assistant-page">
      <div className="eyebrow"><Sparkles size={15} /> SEU GUIA DE LINUX</div>
      <h1>
        Assistente Linux<span className="text-primary">.</span>
      </h1>
      <p className="page-subtitle">Tire dúvidas sobre comandos e aprenda Linux no seu ritmo.</p>
      <section className="assistant-access-card">
        <span className="assistant-avatar assistant-avatar-bot"><Bot size={24} /></span>
        <h2>Entre para conversar com a IA</h2>
        <p>Crie uma conta gratuita ou entre na sua conta para usar o Assistente Linux.</p>
        <div className="assistant-access-actions">
          <Button asChild>
            <Link to="/auth">Entrar</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/cadastro">Criar conta</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

function LinuxAssistant() {
  const ask = useServerFn(askLinuxAssistant);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = draft.trim();
    if (!question || busy) return;

    const conversation: Message[] = [...messages, { role: "user" as const, content: question }].slice(-12);
    setMessages(conversation);
    setDraft("");
    setError("");
    setBusy(true);

    try {
      const answer = await ask({ data: { messages: conversation } });
      setMessages([...conversation, { role: "assistant" as const, content: answer }].slice(-12));
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Não foi possível obter uma resposta agora. Tente novamente.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container page-content assistant-page">
      <div className="eyebrow">
        <Sparkles size={15} />
        SEU GUIA DE LINUX
      </div>
      <h1>
        Assistente Linux<span className="text-primary">.</span>
      </h1>
      <p className="page-subtitle">
        Pergunte sobre comandos, configurações e problemas no seu sistema.
      </p>

      <section className="assistant-panel" aria-label="Conversa com o Assistente Linux">
        <div className="assistant-messages" aria-live="polite">
          {messages.length === 0 ? (
            <div className="assistant-welcome">
              <span className="assistant-avatar assistant-avatar-bot">
                <Bot size={22} />
              </span>
              <h2>O que você quer aprender hoje?</h2>
              <p>Posso explicar comandos, ajudar a escolher uma ferramenta ou investigar um erro.</p>
              <div className="assistant-suggestions">
                {suggestions.map((suggestion) => (
                  <button
                    className="assistant-suggestion"
                    key={suggestion}
                    type="button"
                    onClick={() => setDraft(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message, index) => (
              <article
                className={`assistant-message ${message.role}`}
                key={`${message.role}-${index}`}
              >
                <span
                  className={`assistant-avatar ${message.role === "assistant" ? "assistant-avatar-bot" : "assistant-avatar-user"}`}
                  aria-hidden="true"
                >
                  {message.role === "assistant" ? <Bot size={18} /> : <UserRound size={18} />}
                </span>
                <p>{message.content}</p>
              </article>
            ))
          )}
          {busy && (
            <div className="assistant-loading" role="status">
              <LoaderCircle className="animate-spin" size={17} />
              Preparando uma resposta…
            </div>
          )}
          {error && (
            <p className="assistant-error" role="alert">
              {error}
            </p>
          )}
        </div>

        <form className="assistant-composer" onSubmit={submit}>
          <Textarea
            aria-label="Sua pergunta sobre Linux"
            placeholder="Escreva sua pergunta sobre Linux…"
            value={draft}
            maxLength={4000}
            rows={2}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }
            }}
            disabled={busy}
          />
          <Button type="submit" disabled={busy || !draft.trim()}>
            {busy ? <LoaderCircle className="animate-spin" /> : <Send />}
            Enviar
          </Button>
        </form>
        <p className="assistant-disclaimer">Confira comandos com cuidado antes de executá-los.</p>
      </section>
    </div>
  );
}
