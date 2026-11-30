import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre o projeto — História Viva" },
      {
        name: "description",
        content: "História Viva é uma plataforma educacional de experiências históricas imersivas.",
      },
      { property: "og:title", content: "Sobre o projeto — História Viva" },
      { property: "og:description", content: "Educação, tecnologia e a história de Pernambuco." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Sobre,
});

const status = [
  ["Visualizador 360° com localidades e hotspots", "Implementado"],
  ["Narração em áudio com controles de reprodução", "Implementado"],
  ["Histórico de navegação entre localidades", "Implementado"],
  ["Modelos 3D históricos detalhados", "Fora do escopo atual"],
  ["Conteúdo histórico e fontes bibliográficas", "Estrutura pronta, em curadoria"],
  ["Fontes e referências bibliográficas", "Estrutura pronta, em curadoria"],
];

function Sobre() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:py-20">
      <h1 className="text-[clamp(2.75rem,7vw,5rem)]">Sobre o projeto</h1>
      <div className="mt-8 max-w-prose space-y-4 text-lg leading-relaxed text-muted-foreground">
        <p>
          História Viva é uma plataforma educacional para estudantes, professores e o público em
          geral conhecerem cidades, lugares e períodos históricos por meio de viagens virtuais
          guiadas, começando pelo Recife.
        </p>
        <p>
          A experiência atual usa um visualizador 360° independente, integrado à aplicação por
          iframe. A plataforma roda no navegador e preserva a navegação entre localidades, hotspots
          informativos, pop-ups acessíveis e narrações em áudio.
        </p>
      </div>
      <h2 className="mt-16 text-2xl">O que já funciona</h2>
      <ul className="mt-6 divide-y border-y">
        {status.map(([a, b]) => (
          <li key={a} className="flex flex-wrap items-center justify-between gap-2 py-4 text-sm">
            <span>{a}</span>
            <span
              className={`flex items-center gap-2 text-xs font-medium ${b === "Implementado" ? "text-foreground" : "text-muted-foreground"}`}
            >
              {b === "Implementado" && <span className="hotspot-dot size-2" aria-hidden />}
              {b}
            </span>
          </li>
        ))}
      </ul>
      <Button asChild size="lg" className="mt-10">
        <Link to="/viagens">Ver viagens</Link>
      </Button>
    </div>
  );
}
