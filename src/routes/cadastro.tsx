import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/linuxhub/auth-form";
import { pageHead } from "@/lib/linuxhub";
export const Route = createFileRoute("/cadastro")({
  head: () =>
    pageHead(
      "Criar conta",
      "Comece sua jornada Linux com uma conta e uma distribuição do seu jeito.",
    ),
  component: () => <AuthForm signup />,
});
