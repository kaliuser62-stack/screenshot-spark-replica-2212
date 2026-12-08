import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/linuxhub/auth-form";
import { pageHead } from "@/lib/linuxhub";
export const Route = createFileRoute("/auth")({
  head: () => pageHead("Entrar", "Acesse seu perfil e seu painel personalizado no LinuxHub."),
  component: () => <AuthForm />,
});
