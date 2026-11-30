import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { catalogo } from "@/content/catalogo";

export const Route = createFileRoute("/viagens/")({
  head: () => ({
    meta: [
      { title: "Viagens históricas — História Viva" },
      {
        name: "description",
        content: "Catálogo de experiências históricas imersivas de Pernambuco.",
      },
      { property: "og:title", content: "Viagens históricas — História Viva" },
      {
        property: "og:description",
        content: "Escolha um período da história pernambucana para visitar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Viagens,
});

function Viagens() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
      <h1 className="text-[clamp(2.75rem,7vw,5rem)]">Viagens históricas</h1>
      <p className="mt-6 max-w-xl text-lg text-muted-foreground">
        Escolha um período para começar. Novas salas abrem conforme o acervo cresce.
      </p>
      <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {catalogo.map((c) => (
          <article key={c.id} className="flex flex-col">
            <div className="relative">
              <img
                src={c.imagem}
                alt={c.alt}
                loading="lazy"
                width={1024}
                height={768}
                className={`aspect-[4/3] w-full object-cover shadow-card ${c.disponivel ? "" : "opacity-60 grayscale"}`}
              />
              {!c.disponivel && (
                <span className="absolute left-0 top-4 bg-background px-3 py-1 text-xs font-semibold">
                  Sala em montagem
                </span>
              )}
            </div>
            <div className="mt-5 flex flex-1 flex-col border-l-2 border-vitrine pl-4 [&:has(button:disabled)]:border-border">
              <p className="text-sm text-muted-foreground">{c.periodo}</p>
              <h2 className="mt-1 text-xl">{c.titulo}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {c.descricao}
              </p>
              {c.disponivel ? (
                <Button asChild className="mt-5 h-11 self-start">
                  <Link to="/viagens/marco-zero">Conhecer a viagem</Link>
                </Button>
              ) : (
                <Button disabled variant="secondary" className="mt-5 h-11 self-start">
                  Em breve
                </Button>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
