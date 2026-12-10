import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Terminal, ArrowUpRight, LogOut, Menu, X, Bot } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useSession } from "./session";
import { toast } from "sonner";
export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="LinuxHub início">
      <span className="logo-icon">
        <Terminal size={22} />
      </span>
      <span>
        Linux<span className="text-primary">Hub</span>
        <span className="logo-dot">.</span>
      </span>
    </Link>
  );
}
export function Shell({ children }: { children: ReactNode }) {
  const { user } = useSession();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  async function logout() {
    await queryClient.cancelQueries();
    queryClient.clear();
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Não foi possível sair. Tente novamente.");
      return;
    }
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.style.removeProperty("--primary");
    await navigate({ to: "/auth", replace: true });
  }
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <Logo />
          <nav
            className={open ? "main-nav mobile-open" : "main-nav"}
            aria-label="Navegação principal"
          >
            <Link to="/" activeProps={{ className: "active" }} onClick={() => setOpen(false)}>
              Início
            </Link>
            <Link
              to="/comandos"
              activeProps={{ className: "active" }}
              onClick={() => setOpen(false)}
            >
              Biblioteca de comandos
            </Link>
            <Link
              to="/assistente"
              activeProps={{ className: "active" }}
              onClick={() => setOpen(false)}
            >
              <Bot size={16} /> Assistente IA
            </Link>
            {user && (
              <>
                <Link
                  to="/painel"
                  activeProps={{ className: "active" }}
                  onClick={() => setOpen(false)}
                >
                  Meu painel
                </Link>
                <Link
                  to="/perfil"
                  activeProps={{ className: "active" }}
                  onClick={() => setOpen(false)}
                >
                  Perfil
                </Link>
              </>
            )}
          </nav>
          <div className="header-actions">
            {user ? (
              <Button variant="ghost" onClick={logout}>
                <LogOut />
                Sair
              </Button>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link to="/auth">Entrar</Link>
                </Button>
                <Button asChild className="signup-nav">
                  <Link to="/cadastro">
                    Criar conta <ArrowUpRight />
                  </Link>
                </Button>
              </>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="menu-button"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <Logo />
          <span>Feito para quem escolhe a liberdade.</span>
          <span className="font-mono">LinuxHub © 2026</span>
        </div>
      </footer>
    </div>
  );
}
