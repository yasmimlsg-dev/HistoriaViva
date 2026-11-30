import praca from "@/assets/praca-rio-branco-reconstituicao.jpg";
import forte from "@/assets/em-breve-forte.jpg";
import olinda from "@/assets/em-breve-olinda.jpg";

export interface ItemCatalogo {
  id: string;
  titulo: string;
  periodo: string;
  descricao: string;
  imagem: string;
  alt: string;
  disponivel: boolean;
}

export const catalogo: ItemCatalogo[] = [
  {
    id: "marco-zero",
    titulo: "O Barão e o Marco Zero",
    periodo: "1917–2022",
    descricao:
      "A estátua que saiu do centro, o quadro escandaloso que inspirou a Rosa dos Ventos e a arte arrancada do chão e dos arrecifes.",
    imagem: praca,
    alt: "Reconstituição da Praça Barão do Rio Branco no início do século XX, com a estátua do Barão no centro",
    disponivel: true,
  },
  {
    id: "olinda-colonial",
    titulo: "Olinda colonial",
    periodo: "Séc. XVI",
    descricao: "A vila fundada no alto das colinas e a formação da capitania de Pernambuco.",
    imagem: olinda,
    alt: "Ilustração de igrejas e casarios coloniais em uma colina à beira-mar",
    disponivel: false,
  },
  {
    id: "fortificacoes",
    titulo: "Fortes do litoral",
    periodo: "Séc. XVII",
    descricao: "As fortificações que protegiam a costa pernambucana.",
    imagem: forte,
    alt: "Ilustração de uma fortaleza de pedra junto ao mar ao entardecer",
    disponivel: false,
  },
];
