import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
export const getProfile = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("profiles")
      .select("*")
      .eq("id", context.userId)
      .single();
    if (error) throw new Error("Não foi possível carregar seu perfil.");
    return data;
  });
export const profileSchema = z.object({
  display_name: z.string().trim().min(1).max(100),
  distribution: z.string().trim().min(1).max(100),
  processor: z.string().max(100),
  ram: z.string().max(100),
  storage: z.string().max(100),
  gpu: z.string().max(100),
  theme: z.enum(["default", "distribution", "custom"]),
  custom_color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
});
export const saveProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(profileSchema)
  .handler(async ({ data, context }) => {
    const { data: profile, error } = await context.supabase
      .from("profiles")
      .update(data)
      .eq("id", context.userId)
      .select()
      .single();
    if (error) throw new Error("Não foi possível salvar seu perfil.");
    return profile;
  });
