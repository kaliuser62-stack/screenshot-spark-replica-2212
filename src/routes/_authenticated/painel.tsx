import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { BookOpen, Cpu, ArrowUpRight, Terminal, Lightbulb, Settings2 } from "lucide-react";
import { profileOptions } from "@/lib/profile-query";
import { pageHead } from "@/lib/linuxhub";
import { Button } from "@/components/ui/button";
import { ProfileTheme } from "@/components/linuxhub/theme";
export const Route = createFileRoute("/_authenticated/painel")({
  loader: ({ context }) => context.queryClient.ensureQueryData(profileOptions),
  head: () =>
    pageHead("Meu painel", "Sua distribuição, seus comandos e dicas Linux em um só lugar."),
  component: Dashboard,
});
function Dashboard() {
  const { data: profile } = useSuspenseQuery(profileOptions);
  return (
    <div className="container page-content">
      <ProfileTheme />
      <div className="eyebrow">
        <span className="status-dot" />
        SEU ESPAÇO LINUX
      </div>
      <h1>
        Olá, {profile.display_name || "explorador"}
        <span className="text-primary">.</span>
      </h1>
      <p className="page-subtitle">Um novo dia para explorar, aprender e ir além.</p>
      <div className="dashboard-meta">
        <Terminal size={18} />
        <span>{profile.distribution}</span>
        <span className="muted">sua distribuição</span>
      </div>
      <div className="dashboard-grid">
        <Link to="/comandos" className="feature-card">
          <BookOpen className="feature-icon" />
          <h2>Biblioteca de comandos</h2>
          <p>Encontre o comando certo para o próximo passo.</p>
          <span className="card-link">
            Explorar biblioteca <ArrowUpRight size={18} />
          </span>
        </Link>
        <Link to="/perfil" className="feature-card purple-card">
          <Cpu className="feature-icon" />
          <h2>Seu sistema, seu perfil</h2>
          <p>
            {profile.processor || "Adicione as informações do seu computador."}
            {profile.ram && ` · ${profile.ram} RAM`}
          </p>
          <span className="card-link">
            Editar perfil <ArrowUpRight size={18} />
          </span>
        </Link>
      </div>
      <section className="tips-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">UM POUCO A CADA DIA</div>
            <h2>Dicas rápidas</h2>
          </div>
          <Lightbulb className="text-primary" />
        </div>
        <div className="tips-grid">
          <article>
            <span className="tip-number">01</span>
            <h3>Conheça antes de executar</h3>
            <p>
              Consulte o manual de um comando com <code>man nome-do-comando</code>. Entenda as
              opções e seus efeitos.
            </p>
          </article>
          <article>
            <span className="tip-number">02</span>
            <h3>Permissões com cuidado</h3>
            <p>
              Use <code>sudo</code> somente quando necessário. Ele concede privilégios de
              administrador ao comando.
            </p>
          </article>
          <article>
            <span className="tip-number">03</span>
            <h3>Seu sistema, suas cores</h3>
            <p>Escolha um tema inspirado na sua distribuição e deixe o LinuxHub com a sua cara.</p>
            <Button asChild variant="link">
              <Link to="/perfil">
                <Settings2 />
                Personalizar
              </Link>
            </Button>
          </article>
        </div>
      </section>
    </div>
  );
}
