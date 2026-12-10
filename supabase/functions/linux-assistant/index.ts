import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

type Message = { role: "user" | "assistant"; content: string };

function getSupabasePublishableKey() {
  const legacyKey = Deno.env.get("SUPABASE_ANON_KEY");
  if (legacyKey) return legacyKey;

  const directKey = Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
  if (directKey) return directKey;

  const publishableKeys = Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
  if (!publishableKeys) return undefined;
  try {
    const keys = JSON.parse(publishableKeys) as Record<string, string>;
    return keys.default ?? Object.values(keys)[0];
  } catch {
    return undefined;
  }
}

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return jsonResponse({ error: "Método não permitido." }, 405);

  try {
    const authorization = request.headers.get("Authorization");
    if (!authorization?.startsWith("Bearer ")) {
      return jsonResponse({ error: "Entre na sua conta para usar o assistente." }, 401);
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseKey = getSupabasePublishableKey();
    if (!supabaseUrl || !supabaseKey) {
      return jsonResponse({ error: "A autenticação do assistente não está configurada." }, 500);
    }

    const supabase = createClient(supabaseUrl, supabaseKey, {
      global: { headers: { Authorization: authorization } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData.user) {
      return jsonResponse({ error: "Entre na sua conta para usar o assistente." }, 401);
    }

    const body = (await request.json()) as { messages?: unknown };
    if (
      !Array.isArray(body.messages) ||
      body.messages.length < 1 ||
      body.messages.length > 12
    ) {
      return jsonResponse({ error: "Envie uma conversa válida com até 12 mensagens." }, 400);
    }

    const messages: Message[] = [];
    for (const item of body.messages) {
      if (
        typeof item !== "object" ||
        item === null ||
        !("role" in item) ||
        !("content" in item) ||
        (item.role !== "user" && item.role !== "assistant") ||
        typeof item.content !== "string" ||
        !item.content.trim() ||
        item.content.length > 4000
      ) {
        return jsonResponse({ error: "Uma das mensagens é inválida." }, 400);
      }
      messages.push({ role: item.role, content: item.content.trim() });
    }

    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) {
      console.error("[linux-assistant] LOVABLE_API_KEY is unavailable in the Edge Function environment.");
      return jsonResponse({ error: "O Lovable AI Gateway não está habilitado para este projeto." }, 503);
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Lovable-API-Key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3.8-flash",
        messages: [
          {
            role: "system",
            content:
              "Você é o Assistente Linux do LinuxHub. Responda em português brasileiro, com clareza e foco em ajudar pessoas a aprender Linux. Explique comandos antes de sugeri-los. Destaque quando uma ação pode apagar dados, alterar permissões ou afetar o sistema; prefira alternativas seguras e peça confirmação antes de recomendar operações destrutivas. Nunca diga que executou comandos no computador do usuário.",
          },
          ...messages,
        ],
        temperature: 0.4,
        max_tokens: 1200,
      }),
    });

    if (response.status === 402) {
      return jsonResponse({ error: "Os créditos de IA do projeto acabaram." }, 402);
    }
    if (response.status === 429) {
      return jsonResponse({ error: "Muitas perguntas em sequência. Tente novamente em instantes." }, 429);
    }
    if (!response.ok) {
      console.error(`[linux-assistant] Lovable AI Gateway returned ${response.status}.`);
      return jsonResponse({ error: "Não foi possível obter uma resposta agora. Tente novamente." }, 502);
    }

    const result = (await response.json()) as {
      choices?: Array<{ message?: { content?: unknown } }>;
    };
    const answer = result.choices?.[0]?.message?.content;
    if (typeof answer !== "string" || !answer.trim()) {
      return jsonResponse({ error: "A IA não retornou uma resposta. Tente novamente." }, 502);
    }

    return jsonResponse({ answer: answer.trim() });
  } catch (error) {
    console.error("[linux-assistant] Request failed.", error);
    return jsonResponse({ error: "Não foi possível processar sua pergunta. Tente novamente." }, 500);
  }
});
