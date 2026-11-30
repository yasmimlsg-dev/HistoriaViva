/** Tipos compartilhados pelo conteúdo das viagens históricas. */

export type Extension =
  | { tipo: "curiosidade"; texto: string }
  | { tipo: "passado-presente"; passado: string; presente: string }
  | { tipo: "pergunta"; enunciado: string; opcoes: string[]; correta: number; explicacao: string }
  | { tipo: "reflexao"; texto: string };

export interface Fonte {
  titulo: string;
  autor?: string;
  ano?: string;
  url?: string;
}

export interface Parada {
  id: string;
  /** Ano ou período que abre a parada na linha do tempo */
  ano: string;
  tema: string;
  titulo: string;
  local: string;
  /** ID da localidade em `public/visualizador360/js/data/locations.js`, se houver panorama */
  localidade360?: string;
  texto: string[];
  /** Roteiro para gravar a narração em áudio da parada */
  narracao: string;
  extensoes: Extension[];
  fontes: Fonte[];
}

/** Parada com posição de câmera, usada pela cena 3D em `components/scene/RecifeScene.tsx`. */
export interface ParadaCena3D extends Parada {
  camera: [number, number, number];
  alvo: [number, number, number];
}
