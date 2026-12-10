import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  Terminal,
  BookOpen,
  Cpu,
  Palette,
  ChevronRight,
  Command,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/linuxhub";
import hero from "@/assets/linux-tux.png";
import ubuntuLogo from "@/assets/distro-logos/ubuntu.svg";
import archLogo from "@/assets/distro-logos/archlinux.svg";
import mintLogo from "@/assets/distro-logos/linuxmint.svg";
import fedoraLogo from "@/assets/distro-logos/fedora.svg";
import debianLogo from "@/assets/distro-logos/debian.svg";
import { useSession } from "@/components/linuxhub/session";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Seu universo Linux",
      "Aprenda Linux, explore comandos e personalize sua jornada com o LinuxHub.",
    ),
  component: Index,
});
function Index() {
  const { user } = useSession();
  return (
    <>
      <section className="home-hero">
        <img
          className="hero-image"
          src={hero}
          alt="Tux, o mascote do Linux, sobre uma plataforma tecnológica iluminada em verde e roxo"
        />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="hero-badge">
              <span className="status-dot" />
              <span>OPEN SOURCE. OPEN MIND.</span>
            </div>
            <h1>
              LinuxHub<span className="text-primary">.</span>
            </h1>
            <h2>
              Seu universo Linux
              <br />
              em um só lugar<span className="text-primary">.</span>
            </h2>
            <p>
              Do primeiro comando à sua próxima conquista.
              <br className="desktop-break" /> Aprenda, explore e tenha mais liberdade com o Linux.
            </p>
            <div className="hero-actions">
              <Button size="lg" asChild>
                <Link to={user ? "/painel" : "/cadastro"}>
                  {user ? "Acessar meu painel" : "Começar minha jornada"}
                  <ArrowUpRight />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/comandos">
                  <Terminal />
                  Explorar comandos
                </Link>
              </Button>
            </div>
            <div className="hero-footnote">
              <ShieldCheck size={15} />
              <span>Gratuito. Sem complicação. Do seu jeito.</span>
            </div>
          </div>
          <div className="image-caption">
            <span className="status-dot" />
            <span>powered by freedom</span>
            <span className="caption-line" />
            <span>LINUX / GNU</span>
          </div>
        </div>
      </section>
      <section className="distro-band">
        <div className="container distro-inner">
          <span className="distro-label">
            SUA DISTRO.
            <br />
            <strong>SEU UNIVERSO.</strong>
          </span>
          <div className="distro-word ubuntu">
            <img className="distro-logo" src={ubuntuLogo} alt="" /> ubuntu
          </div>
          <div className="distro-word arch">
            <img className="distro-logo" src={archLogo} alt="" /> arch
            <span className="distro-light">linux</span>
          </div>
          <div className="distro-word mint">
            <img className="distro-logo" src={mintLogo} alt="" /> Linux Mint
          </div>
          <div className="distro-word fedora">
            <img className="distro-logo" src={fedoraLogo} alt="" /> fedora
          </div>
          <div className="distro-word debian">
            <img className="distro-logo" src={debianLogo} alt="" /> debian
          </div>
          <span className="more-distros">
            e muitas outras <span>+</span>
          </span>
        </div>
      </section>
      <section className="home-features container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">MENOS BARREIRAS. MAIS POSSIBILIDADES.</div>
            <h2>
              Tudo para o seu próximo passo<span className="text-primary">.</span>
            </h2>
          </div>
          <span className="section-side">Seu ponto de partida no Linux.</span>
        </div>
        <div className="features-grid">
          <Link to="/comandos" className="feature-card">
            <span className="feature-top">
              <BookOpen className="feature-icon" />
              <ArrowUpRight size={20} />
            </span>
            <h3>
              O comando certo,
              <br />
              na hora certa.
            </h3>
            <p>
              Comandos organizados por categoria, com explicações simples e prontos para copiar.
            </p>
            <span className="card-link">
              Explorar biblioteca <ArrowRight size={17} />
            </span>
            <span className="mini-code">
              <span>❯</span> ls -lah <span className="code-comment"># explore.</span>
            </span>
          </Link>
          <Link to={user ? "/perfil" : "/cadastro"} className="feature-card purple-card">
            <span className="feature-top">
              <Cpu className="feature-icon" />
              <ArrowUpRight size={20} />
            </span>
            <h3>
              Seu sistema.
              <br />
              Seu ponto de partida.
            </h3>
            <p>Reúna sua distribuição e as informações do seu computador em um perfil só seu.</p>
            <span className="card-link">
              Criar meu perfil <ArrowRight size={17} />
            </span>
            <div className="mini-spec">
              <span>
                <Cpu size={14} />
                CPU
              </span>
              <span>RAM</span>
              <span>GPU</span>
              <span>SSD</span>
            </div>
          </Link>
          <Link to={user ? "/perfil" : "/cadastro"} className="feature-card">
            <span className="feature-top">
              <Palette className="feature-icon" />
              <ArrowUpRight size={20} />
            </span>
            <h3>
              Linux tem liberdade.
              <br />
              Seu tema também.
            </h3>
            <p>
              Uma aparência inspirada na sua distribuição favorita. Ou na cor que você escolher.
            </p>
            <span className="card-link">
              Deixar do meu jeito <ArrowRight size={17} />
            </span>
            <div className="mini-swatches">
              <i className="swatch-default" />
              <i className="swatch-blue" />
              <i className="swatch-purple" />
              <i className="swatch-orange" />
              <i className="swatch-red" />
            </div>
          </Link>
        </div>
      </section>
      <section className="home-cta">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow">
              <Command size={14} />A PRÓXIMA LINHA É SUA.
            </span>
            <h2>
              Mais conhecimento.
              <br />
              Mais liberdade.
            </h2>
            <p>Comece pequeno. Vá tão longe quanto quiser.</p>
          </div>
          <Button size="lg" asChild>
            <Link to={user ? "/painel" : "/cadastro"}>
              {user ? "Ir para meu painel" : "Fazer parte do LinuxHub"}
              <ChevronRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
