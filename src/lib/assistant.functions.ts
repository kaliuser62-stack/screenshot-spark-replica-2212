import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const assistantInputSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(4000),
      }),
    )
    .min(1)
    .max(12),
});

export const askLinuxAssistant = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(assistantInputSchema)
  .handler(async ({ data, context }) => {
    const { data: result, error } = await context.supabase.functions.invoke("linux-assistant", {
      body: { messages: data.messages },
    });

    if (error) {
      const errorContext = (error as { context?: unknown }).context;
      if (errorContext instanceof Response) {
        const failure = (await errorContext.clone().json().catch(() => null)) as
          | { error?: unknown }
          | null;
        if (typeof failure?.error === "string") throw new Error(failure.error);
      }
      throw new Error("Não foi possível conectar à IA. Publique a função linux-assistant no Lovable.");
    }
    if (typeof result?.answer !== "string" || !result.answer.trim()) {
      throw new Error("A IA não retornou uma resposta. Tente novamente.");
    }

    return result.answer.trim();
  });
