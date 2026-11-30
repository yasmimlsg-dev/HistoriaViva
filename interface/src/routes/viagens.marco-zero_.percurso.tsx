import { createFileRoute, Link } from "@tanstack/react-router";

import { PanoramaViewer } from "@/components/experience/PanoramaViewer";
import { Button } from "@/components/ui/button";
import { experiencia, paradas } from "@/content/marco-zero";

export const Route = createFileRoute("/viagens/marco-zero_/percurso")({
  ssr: false,
  validateSearch: (search: Record<string, unknown>): { local?: string | undefined } => ({
    local: typeof search["local"] === "string" ? search["local"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Experiência 360°: O Barão e o Marco Zero — História Viva" },
      {
        name: "description",
        content: "Explore a Praça do Marco Zero em 360°, como era no início do século XX.",
      },
      { property: "og:title", content: "Experiência 360°: O Barão e o Marco Zero" },
      {
        property: "og:description",
        content: "Caminhe pela praça e abra os pontos informativos sobre a estátua do Barão.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Percurso,
});

function Percurso() {
  const { local } = Route.useSearch();
  return (
    <div className="bg-ink text-ink-foreground">
      <section aria-labelledby="experience-title">
        <div className="mx-auto max-w-6xl px-4 pb-5 pt-8">
          <p className="text-sm text-vitrine">{experiencia.periodo}</p>
          <h1 id="experience-title" className="mt-2 text-[clamp(2rem,4.5vw,3.25rem)]">
            {experiencia.titulo}
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
            Você está na praça no início do século XX, quando o Barão ainda ocupava o centro. Olhe
            ao redor, siga os pontos dourados até o cais e abra os pontos informativos.
          </p>
        </div>
        <div className="mx-auto max-w-6xl overflow-hidden sm:px-4">
          <div className="overflow-hidden border-y sm:border sm:shadow-card">
            <PanoramaViewer local={local} />
          </div>
        </div>
      </section>

      <div className="bg-background text-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 md:grid-cols-[1.3fr_1fr]">
          <article>
            <h2 className="text-2xl">Sobre esta viagem</h2>
            <div className="mt-4 max-w-prose space-y-4 leading-relaxed text-foreground/90">
              {experiencia.contexto.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
          <aside className="self-start border-t-2 border-vitrine bg-card p-6">
            <h2 className="text-xl">Objetivos de aprendizagem</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm marker:text-vitrine">
              {experiencia.objetivos.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ul>
            <h2 className="mt-8 text-xl">Paradas da linha do tempo</h2>
            <ol className="mt-4 space-y-2 text-sm">
              {paradas.map((p) => (
                <li key={p.id} className="flex items-center gap-3">
                  <span className="hotspot-dot" aria-hidden />
                  <Link
                    to="/viagens/marco-zero"
                    hash={p.id}
                    className="hover:underline hover:decoration-vitrine"
                  >
                    <span className="font-semibold tabular-nums">{p.ano}</span> {p.titulo}
                  </Link>
                </li>
              ))}
            </ol>
            <Button asChild variant="outline" className="mt-6 h-11">
              <Link to="/viagens/marco-zero">Ver a linha do tempo</Link>
            </Button>
          </aside>
        </div>
      </div>
    </div>
  );
}
