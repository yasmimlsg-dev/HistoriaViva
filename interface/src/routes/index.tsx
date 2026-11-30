import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import hero from "@/assets/praca-rio-branco-reconstituicao.jpg";
import baraoMar from "@/assets/barao-diante-do-mar-reconstituicao.jpg";
import { experiencia, paradas } from "@/content/marco-zero";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "História Viva — Conheça Pernambuco através do tempo" },
      {
        name: "description",
        content:
          "Viagens históricas imersivas pela história de Pernambuco, com panoramas 360° no navegador.",
      },
      { property: "og:title", content: "História Viva" },
      {
        property: "og:description",
        content: "Conheça Pernambuco através do tempo com viagens históricas guiadas em 360°.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const passos = [
  { t: "Escolha uma viagem", d: "Selecione um período da história de Pernambuco." },
  {
    t: "Olhe ao redor",
    d: "Arraste com o mouse ou o dedo para girar o panorama em 360°.",
  },
  {
    t: "Siga o percurso",
    d: "Toque nos pontos dourados para caminhar até a próxima localidade.",
  },
  {
    t: "Leia e ouça",
    d: "Abra os pontos informativos para ler a descrição e ouvir a narração.",
  },
];

function Index() {
  return (
    <>
      {/* Hero: a primeira viagem exposta como peça de museu, com sua ficha. */}
      <section className="parede-iluminada border-b">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1fr_1.15fr] lg:items-end lg:gap-16 lg:pb-24">
          <div>
            <h1 className="text-[clamp(3.25rem,10vw,7.5rem)]">
              História
              <br />
              Viva
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
              Caminhe por cidades e períodos históricos em panoramas 360°, com narração e conteúdo
              didático, direto no navegador. A visita começa pelo Recife.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button asChild size="lg">
                <Link to="/viagens">Escolher uma viagem</Link>
              </Button>
              <a
                href="#como-funciona"
                className="text-sm font-semibold underline decoration-foreground/30 underline-offset-4 hover:decoration-vitrine"
              >
                Como funciona a visita
              </a>
            </div>
          </div>

          <figure>
            <img
              src={hero}
              alt="Reconstituição da Praça Barão do Rio Branco, com a estátua do Barão no centro"
              width={1600}
              height={1200}
              className="animate-acender aspect-[4/3] w-full object-cover shadow-card"
            />
            <figcaption className="mt-5 grid max-w-sm grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-l-2 border-vitrine pl-4 text-sm">
              <span className="col-span-2 font-semibold">Praça Barão do Rio Branco</span>
              <span className="text-muted-foreground">Período</span>
              <span>Início do século XX</span>
              <span className="text-muted-foreground">Técnica</span>
              <span>Reconstituição digital, recorte do panorama 360° da viagem</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Como funciona: é uma sequência real, por isso o percurso com pontos. */}
      <section id="como-funciona" className="scroll-mt-20 border-b">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h2 className="text-3xl sm:text-4xl">Como funciona a visita</h2>
          <ol className="relative mt-12 grid gap-10 border-l border-border pl-8 lg:grid-cols-4 lg:gap-8 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-10">
            {passos.map((p, i) => (
              <li key={p.t} className="relative">
                <span
                  className="hotspot-dot absolute -left-[37px] top-1.5 lg:-top-[45px] lg:left-0"
                  aria-hidden
                />
                <p className="font-display text-sm font-semibold text-vitrine font-wide">
                  Passo {i + 1}
                </p>
                <h3 className="mt-2 text-lg">{p.t}</h3>
                <p className="mt-2 max-w-[28ch] text-sm leading-relaxed text-muted-foreground">
                  {p.d}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Primeira viagem */}
      <section className="border-b bg-ink">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-[1.1fr_1fr] md:items-center">
          <img
            src={baraoMar}
            alt="A estátua do Barão do Rio Branco diante do cais, em reconstituição digital"
            width={1200}
            height={900}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover shadow-card"
          />
          <div>
            <p className="text-sm text-muted-foreground">Primeira viagem, {experiencia.periodo}</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">{experiencia.titulo}</h2>
            <p className="mt-5 max-w-prose leading-relaxed text-muted-foreground">
              {experiencia.resumo}
            </p>
            <h3 className="mt-8 font-sans text-sm font-semibold [font-stretch:100%]">
              Paradas do percurso
            </h3>
            <ol className="mt-4 space-y-3">
              {paradas.map((p) => (
                <li key={p.id} className="flex items-center gap-3 text-sm">
                  <span className="hotspot-dot" aria-hidden />
                  <span>
                    <span className="font-semibold tabular-nums">{p.ano}</span>{" "}
                    <span className="text-muted-foreground">{p.titulo}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Button asChild size="lg" className="mt-9">
              <Link to="/viagens/marco-zero">Conhecer a viagem</Link>
            </Button>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-20 md:grid-cols-[1fr_1.2fr]">
          <h2 className="text-3xl">Um museu que cabe no navegador</h2>
          <div className="max-w-prose space-y-4 leading-relaxed text-muted-foreground">
            <p>
              As localidades históricas abrem direto no site, sem instalar aplicativos. Use o mouse
              ou o toque para olhar ao redor, caminhe pelos pontos dourados e ouça as narrações dos
              pontos informativos.
            </p>
            <Link
              to="/sobre"
              className="inline-block font-semibold text-foreground underline decoration-vitrine underline-offset-4"
            >
              Saiba mais sobre o projeto
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
