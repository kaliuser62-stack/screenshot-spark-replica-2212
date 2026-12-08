import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Copy, Check, Terminal, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { commands, categories, pageHead } from "@/lib/linuxhub";
import { toast } from "sonner";
export const Route = createFileRoute("/comandos")({
  head: () =>
    pageHead(
      "Biblioteca de comandos",
      "Encontre e copie comandos Linux organizados por categoria, com descrições claras.",
    ),
  component: Commands,
});
function Commands() {
  const [category, setCategory] = useState("Todos");
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState("");
  const filtered = commands.filter(
    (c) =>
      (category === "Todos" || c.category === category) &&
      `${c.name} ${c.code} ${c.description}`.toLowerCase().includes(search.toLowerCase()),
  );
  async function copy(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(code);
      toast.success("Comando copiado.");
    } catch {
      toast.error("Não foi possível copiar. Selecione o comando para copiar manualmente.");
    }
  }
  return (
    <div className="container page-content">
      <div className="eyebrow">
        <Terminal size={15} />
        SEU PRÓXIMO COMANDO ESTÁ AQUI
      </div>
      <h1>
        Biblioteca de comandos<span className="text-primary">.</span>
      </h1>
      <p className="page-subtitle">Menos dúvida. Mais autonomia no terminal.</p>
      <div className="search-field">
        <Search size={20} />
        <input
          aria-label="Buscar comandos"
          placeholder="Buscar por nome, comando ou descrição…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="font-mono">{commands.length} comandos</span>
      </div>
      <div className="library-layout">
        <aside className="category-list" aria-label="Categorias">
          <span className="eyebrow">CATEGORIAS</span>
          {categories.map((c) => (
            <Button
              key={c}
              variant="ghost"
              className={category === c ? "category-button selected" : "category-button"}
              onClick={() => setCategory(c)}
            >
              {c}
              <ArrowUpRight size={14} />
            </Button>
          ))}
        </aside>
        <section>
          <div className="results-heading">
            <h2>{category}</h2>
            <span>{filtered.length} resultados</span>
          </div>
          <div className="command-grid">
            {filtered.map((c) => (
              <article className="command-card" key={c.code}>
                <span className="command-category">{c.category}</span>
                <h3>{c.name}</h3>
                <p>{c.description}</p>
                <div className="command-code">
                  <code>{c.code}</code>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Copiar ${c.name}`}
                    title="Copiar comando"
                    onClick={() => copy(c.code)}
                  >
                    {copied === c.code ? <Check /> : <Copy />}
                  </Button>
                </div>
              </article>
            ))}
          </div>
          {!filtered.length && (
            <div className="empty-state">
              <Search />
              <h3>Nenhum comando encontrado</h3>
              <p>Tente outro termo ou categoria.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearch("");
                  setCategory("Todos");
                }}
              >
                Limpar busca
              </Button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
