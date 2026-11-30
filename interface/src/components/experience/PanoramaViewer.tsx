import { cn } from "@/lib/utils";

interface PanoramaViewerProps {
  className?: string;
  /** ID da localidade inicial em locations.js */
  local?: string | undefined;
}

export function PanoramaViewer({ className, local }: PanoramaViewerProps) {
  const params = new URLSearchParams({ embedded: "1" });
  if (local) params.set("local", local);
  const viewerUrl = `${import.meta.env.BASE_URL}visualizador360/index.html?${params}`;

  return (
    <iframe
      className={cn("block h-[min(72vh,760px)] min-h-[390px] w-full border-0", className)}
      title="Panorama 360° da Praça Barão do Rio Branco"
      src={viewerUrl}
      loading="eager"
      scrolling="no"
      allow="autoplay; fullscreen"
      allowFullScreen
    />
  );
}
