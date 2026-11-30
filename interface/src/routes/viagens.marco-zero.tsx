import { createFileRoute, Link } from "@tanstack/react-router";
import { Monitor, MousePointer2 } from "lucide-react";
import { ExtensionBlock } from "@/components/experience/Extensions";
import { Button } from "@/components/ui/button";
import img from "@/assets/praca-rio-branco-reconstituicao.jpg";
import { experiencia, paradas } from "@/content/marco-zero";

export const Route = createFileRoute("/viagens/marco-zero")({
  head: () => ({
    meta: [
      { title: "O Barão e o Marco Zero (1917–2022) — História Viva" },
      {
        name: "description",
        content:
          "A estátua do Barão do Rio Branco, o painel de Cícero Dias e a arte furtada do Marco Zero do Recife.",
      },
      { property: "og:title", content: "O Barão e o Marco Zero" },
      {
        property: "og:description",
        content: "Uma viagem pela praça onde o Recife começou, de 1917 a 2022.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Intro,
});

function Intro() {
  return (
    <div>
      <div className="mx-auto max-w-5xl px-4 pt-14">
        <Link to="/viagens" className="text-sm text-muted-foreground hover:text-foreground">
          Voltar às viagens
        </Link>
        <p className="mt-8 text-sm text-vitrine">{experiencia.periodo}</p>
        <h1 className="mt-3 text-[clamp(2.5rem,6vw,4.5rem)]">{experiencia.titulo}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {experiencia.resumo}
        </p>
        <figure className="mt-10">
          <img
            src={img}
            alt="Reconstituição digital da Praça Barão do Rio Branco, com a estátua do Barão no centro"
            width={1600}
            height={1200}
            className="aspect-[16/8] w-full object-cover object-[50%_35%] shadow-card"
          />
          <figcaption className="mt-4 max-w-md border-l-2 border-vitrine pl-4 text-xs text-muted-foreground">
            Reconstituição artística da praça no início do século XX, recortada do panorama 360° da
            viagem. Não é um registro fotográfico da época.
          </figcaption>
        </figure>

        <div className="mt-14 grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <section>
            <h2 className="text-2xl">Contexto histórico</h2>
            <div className="mt-4 max-w-prose space-y-4 leading-relaxed text-foreground/90">
              {experiencia.contexto.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <h2 className="mt-12 text-2xl">Objetivos de aprendizagem</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-vitrine">
              {experiencia.objetivos.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </section>
          <aside className="space-y-6 self-start">
            <div className="border bg-background p-6 text-sm">
              <h2 className="text-xl">Como navegar no panorama</h2>
              <p className="mt-3 flex gap-2">
                <Monitor className="mt-0.5 size-4 shrink-0 text-vitrine" aria-hidden />
                Arraste com o mouse ou o dedo para olhar ao redor em 360°.
              </p>
              <p className="mt-3 flex gap-2">
                <MousePointer2 className="mt-0.5 size-4 shrink-0 text-vitrine" aria-hidden />
                Toque nos pontos dourados para caminhar e nos ícones de informação para ler sobre a
                estátua e os prédios da praça.
              </p>
            </div>
            <Button asChild size="lg" className="w-full">
              <Link to="/viagens/marco-zero/percurso">Entrar na praça em 360°</Link>
            </Button>
          </aside>
        </div>
      </div>

      {/* Linha do tempo: as paradas são uma sequência cronológica real. */}
      <section aria-labelledby="linha-do-tempo" className="mt-20 border-t bg-ink">
        <div className="mx-auto max-w-5xl px-4 py-16">
          <h2 id="linha-do-tempo" className="text-3xl sm:text-4xl">
            Linha do tempo
          </h2>
          <ol className="mt-12 space-y-16 border-l border-border pl-8 sm:pl-12">
            {paradas.map((p) => (
              <li key={p.id} id={p.id} className="relative scroll-mt-24">
                <span
                  className="hotspot-dot absolute -left-[37px] top-3 sm:-left-[53px]"
                  aria-hidden
                />
                <p className="font-display text-4xl font-bold text-vitrine font-wide tabular-nums">
                  {p.ano}
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  {p.tema}, {p.local}
                </p>
                <h3 className="mt-1 text-2xl">{p.titulo}</h3>
                <div className="mt-5 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
                  <div className="max-w-prose space-y-4 leading-relaxed text-foreground/90">
                    {p.texto.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                    {p.localidade360 && (
                      <Button asChild variant="outline" className="h-11">
                        <Link to="/viagens/marco-zero/percurso" search={{ local: p.localidade360 }}>
                          Ver este lugar em 360°
                        </Link>
                      </Button>
                    )}
                  </div>
                  <div className="space-y-4">
                    {p.extensoes.map((e, i) => (
                      <ExtensionBlock key={`${p.id}-${i}`} ext={e} />
                    ))}
                  </div>
                </div>
                {p.fontes.length > 0 && (
                  <details className="mt-6 text-sm text-muted-foreground">
                    <summary className="cursor-pointer font-semibold text-foreground">
                      Fontes desta parada ({p.fontes.length})
                    </summary>
                    <ul className="mt-3 space-y-1.5 pl-4">
                      {p.fontes.map((f) => (
                        <li key={f.titulo} className="list-disc marker:text-vitrine">
                          {f.url ? (
                            <a
                              href={f.url}
                              target="_blank"
                              rel="noreferrer"
                              className="underline decoration-foreground/30 underline-offset-4 hover:decoration-vitrine"
                            >
                              {f.titulo}
                            </a>
                          ) : (
                            f.titulo
                          )}
                          {f.autor && <span>, {f.autor}</span>}
                          {f.ano && <span> ({f.ano})</span>}
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </li>
            ))}
          </ol>
          <div className="mt-16 flex justify-center">
            <Button asChild size="lg">
              <Link to="/viagens/marco-zero/percurso">Entrar na praça em 360°</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
