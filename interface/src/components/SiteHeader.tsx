import { Link } from "@tanstack/react-router";

const links = [
  { to: "/", label: "Início" },
  { to: "/viagens", label: "Viagens" },
  { to: "/sobre", label: "Sobre o projeto" },
] as const;

/**
 * Logomarca: uma lente 360° (anel) cortada pela linha do horizonte, com o ponto
 * dourado de visita no centro — o mesmo marcador dos hotspots do panorama.
 */
export function BrandMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="none">
      <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="2" />
      <path d="M3 16h7M22 16h7" stroke="currentColor" strokeWidth="2" />
      <circle cx="16" cy="16" r="4.5" fill="var(--vitrine)" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-base font-bold tracking-tight font-wide"
        >
          <BrandMark />
          <span className="max-[420px]:sr-only">História Viva</span>
        </Link>
        <nav aria-label="Principal" className="flex gap-0 text-sm sm:gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="relative px-3 py-2 text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground data-[status=active]:after:absolute data-[status=active]:after:inset-x-3 data-[status=active]:after:-bottom-[13px] data-[status=active]:after:h-0.5 data-[status=active]:after:bg-vitrine"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <BrandMark className="size-7" />
            <p className="font-display text-base font-bold font-wide">História Viva</p>
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Plataforma educacional de viagens históricas imersivas sobre Pernambuco.
          </p>
        </div>
        <nav aria-label="Rodapé" className="text-sm">
          <p className="font-semibold">Navegação</p>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            <li>
              <Link to="/viagens" className="hover:text-foreground">
                Viagens históricas
              </Link>
            </li>
            <li>
              <Link to="/sobre" className="hover:text-foreground">
                Sobre o projeto
              </Link>
            </li>
          </ul>
        </nav>
        <p className="text-sm text-muted-foreground">
          Protótipo educacional, versão 0.1. O conteúdo está em revisão para inclusão de fontes
          bibliográficas.
        </p>
      </div>
    </footer>
  );
}
