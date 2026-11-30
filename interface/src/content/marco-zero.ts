/**
 * Conteúdo histórico da experiência "O Barão e o Marco Zero".
 * Cada parada lista as fontes consultadas. Os panoramas 360° são reconstituições
 * artísticas e não registros fotográficos da época.
 */
import type { Fonte, Parada } from "./tipos";

export type { Extension, Fonte, Parada } from "./tipos";

const fontes = {
  jornalDigital: {
    titulo: "O que existia no Marco Zero do Recife antes do Marco Zero?",
    autor: "Jornal Digital do Recife",
    ano: "2023",
    url: "https://jornaldigital.recife.br/2023/03/07/o-que-existia-no-marco-zero-do-recife-antes-do-marco-zero/",
  },
  folhaAntigoNovo: {
    titulo: "Quando o antigo encontra o novo no coração do Recife",
    autor: "Folha de Pernambuco",
    url: "https://www.folhape.com.br/colunistas/inspiracao-recife/quando-o-antigo-encontra-o-novo-no-coracao-do-recife/42294/",
  },
  wikipedia: {
    titulo: "Praça Rio Branco (Recife)",
    autor: "Wikipédia",
    url: "https://pt.wikipedia.org/wiki/Pra%C3%A7a_Rio_Branco_(Recife)",
  },
  quintoAndar: {
    titulo:
      "Praça do Marco Zero: área histórica de Recife de onde partem os caminhos de Pernambuco",
    autor: "QuintoAndar Guias",
    url: "https://www.quintoandar.com.br/guias/cidades/praca-do-marco-zero/",
  },
  diarioBarao: {
    titulo: "As armas do barão assim de lado",
    autor: "Diario de Pernambuco",
    ano: "2015",
    url: "http://blogs.diariodepernambuco.com.br/diretodaredacao/2015/02/23/11833/",
  },
  algomais: {
    titulo: "9 praças do Recife no século passado",
    autor: "Revista Algomais",
    url: "https://algomais.com/9-pracas-do-recife-no-seculo-passado/",
  },
  folhaParque: {
    titulo: "Parque das Esculturas de Francisco Brennand volta a ter peças furtadas",
    autor: "Folha de Pernambuco",
    ano: "2020",
    url: "https://www.folhape.com.br/cultura/parque-das-esculturas-de-francisco-brennand-volta-a-ter-pecas-furtadas/164610/",
  },
  diarioFurto: {
    titulo: "Obras são furtadas do Parque de Esculturas de Francisco Brennand, no Recife",
    autor: "Diario de Pernambuco",
    ano: "2020",
    url: "https://www.diariodepernambuco.com.br/noticia/viver/2020/12/obras-sao-roubadas-do-parque-de-esculturas-de-francisco-brennand.html",
  },
  folhaSucata: {
    titulo:
      "Obras de arte furtadas do Parque das Esculturas Francisco Brennand foram vendidas como sucata",
    autor: "Folha de Pernambuco",
    url: "https://www.folhape.com.br/noticia/detalhe/obras-de-arte-furtadas-do-parque-das-esculturas-francisco-brennand/176287/",
  },
  folhaIndiciados: {
    titulo:
      "Dois comerciantes e mais oito pessoas são indiciadas por furtos de obras do Parque das Esculturas",
    autor: "Folha de Pernambuco",
    url: "https://www.folhape.com.br/noticias/inquerito-policial-indicia-nove-pessoas-por-furtos-de-obras-do-parque/176230/",
  },
  oxeRecife: {
    titulo: "Maracatu, escultura em bronze de Abelardo da Hora, também é pilhado",
    autor: "#OxeRecife",
    ano: "2022",
    url: "https://oxerecife.com.br/maracatu-escultura-em-bronze-de-abelardo-da-hora-tambem-e-pilhado-perdeu-estandarte-e-palio/",
  },
  prefeitura2022: {
    titulo: "Prefeitura do Recife irá recuperar monumentos que foram alvo de vandalismos e furtos",
    autor: "Prefeitura do Recife",
    ano: "2022",
    url: "https://www2.recife.pe.gov.br/noticias/24/08/2022/prefeitura-do-recife-ira-recuperar-monumentos-que-foram-alvo-de-vandalismos-e",
  },
  itauCicero: {
    titulo: "Cicero Dias",
    autor: "Enciclopédia Itaú Cultural",
    url: "https://enciclopedia.itaucultural.org.br/pessoas/560-cicero-dias",
  },
  unicampPainel: {
    titulo: 'Cícero Dias: "Eu vi o mundo"... as luzes e as cores do Nordeste',
    autor: "Dalmo de Oliveira Souza e Silva (XI Encontro de História da Arte, Unicamp)",
    ano: "2015",
    url: "https://www.ifch.unicamp.br/eha/atas/2015/Dalmo%20de%20Oliveira%20Souza%20e%20Silva.pdf",
  },
  ebiografia: {
    titulo: "Biografia de Cícero Dias",
    autor: "eBiografia",
    url: "https://www.ebiografia.com/cicero_dias/",
  },
  simoesAssis: {
    titulo: "Cícero Dias: biografia e exposições",
    autor: "Simões de Assis",
    url: "https://simoesdeassis.com/artistas/cicero-dias",
  },
  imoInsights: {
    titulo: "Eu vi o Brasil",
    autor: "IMO Insights",
    url: "https://imoinsights.com.br/evb",
  },
  versoCritico: {
    titulo: 'Marco Zero: a "cara" do Recife',
    autor: "Verso Crítico",
    ano: "2017",
    url: "https://versocritico.wordpress.com/2017/11/11/marco-zero-cara-recife/",
  },
} satisfies Record<string, Fonte>;

export const experiencia = {
  id: "marco-zero",
  titulo: "O Barão e o Marco Zero",
  periodo: "1917–2022",
  resumo:
    "A praça onde o Recife começou: a estátua que saiu do centro, o marco que mudou de lugar, o quadro escandaloso que inspirou a Rosa dos Ventos e a arte arrancada do chão e dos arrecifes.",
  contexto: [
    "Nos anos 1910, uma grande reforma no Bairro do Recife derrubou o antigo Cais da Lingueta. No lugar surgiu a Praça Barão do Rio Branco, de onde saem avenidas em leque.",
    "Em 1917, o centro da praça recebeu a estátua de bronze do Barão do Rio Branco. Em 1938, o Automóvel Clube de Pernambuco instalou ali o Marco Zero, o ponto de onde se medem as distâncias das estradas do estado.",
    "Em 1999, uma nova reforma abriu a praça para o mar, levou a estátua e o marco para a borda e pôs no centro a Rosa dos Ventos de Cícero Dias. No ano seguinte, Francisco Brennand inaugurou o Parque das Esculturas nos arrecifes em frente. Duas décadas depois, boa parte dessa arte tinha sido furtada.",
  ],
  objetivos: [
    "Perceber como uma praça muda de sentido quando muda de desenho.",
    "Discutir quem decide o que fica no centro e o que vai para a borda da memória de uma cidade.",
    "Conhecer obras de arte pública do Recife e seus autores, como Cícero Dias e Francisco Brennand.",
    "Refletir sobre o furto de patrimônio e sobre quem é responsável por protegê-lo.",
  ],
};

export const paradas: Parada[] = [
  {
    id: "estatua-1917",
    ano: "1917",
    tema: "Uma praça nova",
    titulo: "O Barão no centro",
    local: "Praça Barão do Rio Branco",
    localidade360: "praca-01",
    texto: [
      "Nos anos 1910, o Bairro do Recife passou por uma grande reforma. O Cais da Lingueta foi demolido e, na área, nasceu uma praça de onde partem quatro avenidas. Ao redor dela surgiram prédios como a nova sede da Associação Comercial de Pernambuco e a do Bank of London & South America, onde hoje funciona a Caixa Cultural.",
      "Em 1917, a praça ganhou a estátua de bronze do Barão do Rio Branco, obra do escultor francês Félix Charpentier. A figura, com cerca de 2,5 metros, fica sobre um pedestal de pedra de 4,2 metros esculpido por Corbiniano Vilaça: são quase 7 metros no total. Por mais de 80 anos foi ela que ocupou o centro da praça, de frente para o mar.",
    ],
    narracao:
      "Estamos na Praça Barão do Rio Branco, no início do século vinte. A estátua de bronze do Barão foi inaugurada aqui em 1917 e ocupou o centro da praça, olhando para o mar, por mais de oitenta anos.",
    extensoes: [
      {
        tipo: "curiosidade",
        texto:
          "José Maria da Silva Paranhos Júnior, o Barão do Rio Branco, foi diplomata e é lembrado como patrono da diplomacia brasileira. Ele morreu em 1912, cinco anos antes da inauguração da estátua no Recife.",
      },
      {
        tipo: "pergunta",
        enunciado: "O que ocupava o centro da praça antes de 1999?",
        opcoes: [
          "A Rosa dos Ventos de Cícero Dias",
          "A estátua do Barão do Rio Branco",
          "A Coluna de Cristal de Brennand",
        ],
        correta: 1,
        explicacao:
          "De 1917 até a reforma de 1999, a estátua do Barão ficava no centro da praça. A Rosa dos Ventos só chegou em 1999.",
      },
    ],
    fontes: [fontes.jornalDigital, fontes.folhaAntigoNovo, fontes.wikipedia],
  },
  {
    id: "quadro-1931",
    ano: "1931",
    tema: "A arte mutilada",
    titulo: "O quadro que escandalizou o Rio",
    local: "Escola Nacional de Belas Artes, Rio de Janeiro",
    texto: [
      'Entre 1926 e 1929, o jovem pernambucano Cícero Dias pintou um painel enorme: cerca de 15 metros de comprimento por 2 de altura, em guache e aquarela sobre papel. O nome era "Eu vi o mundo... Ele começava no Recife". Eram dezenas de pequenas cenas, umas românticas, outras eróticas, como um sonho contínuo que partia da cidade natal do artista.',
      'Em 1931, o painel foi exposto no Salão Revolucionário da Escola Nacional de Belas Artes, no Rio de Janeiro, e causou escândalo pelo tamanho, pelas imagens de sonho e pelos nus. Durante a exposição, agressores cortaram o trecho conhecido como "Mulheres nuas e ação". A obra perdeu cerca de 3 metros e nunca mais voltou ao tamanho original.',
      "Quase 70 anos depois, o título do quadro virou o lema da praça. A reforma de 1999 foi idealizada a partir dessa ideia de que o mundo começa no Recife, e o próprio Cícero Dias desenhou a Rosa dos Ventos do centro.",
    ],
    narracao:
      "Em 1931, o painel Eu vi o mundo, ele começava no Recife, de Cícero Dias, escandalizou o Rio de Janeiro. Uma parte com figuras nuas foi cortada por agressores. Décadas depois, o título do quadro inspirou o desenho da Praça do Marco Zero.",
    extensoes: [
      {
        tipo: "curiosidade",
        texto:
          "Apesar dos boatos, o painel não ficou perdido nem escondido. Ele voltou a ser exposto na Bienal de São Paulo de 1965 e, em 1996, numa mostra na sede da Unesco, em Paris, aberta pelo presidente Fernando Henrique Cardoso.",
      },
      {
        tipo: "pergunta",
        enunciado: "O que aconteceu com o painel durante a exposição de 1931?",
        opcoes: [
          "Foi premiado como melhor obra do Salão",
          "Teve um trecho de cerca de 3 metros cortado por agressores",
          "Foi enterrado pelo artista no Recife",
        ],
        correta: 1,
        explicacao:
          'Agressores cortaram o trecho chamado "Mulheres nuas e ação", e o painel perdeu cerca de 3 metros.',
      },
      {
        tipo: "reflexao",
        texto:
          "Uma obra que escandalizou em 1931 virou, em 1999, o símbolo da praça mais conhecida do Recife. O que mudou: a obra ou o olhar da cidade?",
      },
    ],
    fontes: [
      fontes.itauCicero,
      fontes.unicampPainel,
      fontes.ebiografia,
      fontes.simoesAssis,
      fontes.imoInsights,
      fontes.versoCritico,
    ],
  },
  {
    id: "marco-1938",
    ano: "1938",
    tema: "O ponto de partida",
    titulo: "Nasce o Marco Zero",
    local: "Praça Barão do Rio Branco",
    localidade360: "praca-02",
    texto: [
      "Em 31 de janeiro de 1938, o Automóvel Clube de Pernambuco doou à cidade um pequeno obelisco: o Marco Zero. É a partir dele que se contam as distâncias oficiais das estradas de Pernambuco.",
      "O marco ficou tão conhecido que deu à praça um apelido. Hoje quase ninguém a chama pelo nome oficial: para o Recife, ela é a Praça do Marco Zero.",
    ],
    narracao:
      "Em 1938, o Automóvel Clube de Pernambuco instalou aqui o Marco Zero, ponto de partida das distâncias das estradas do estado. Foi ele que deu à praça o nome pelo qual todo mundo a conhece.",
    extensoes: [
      {
        tipo: "passado-presente",
        passado: "Um obelisco no centro da praça, perto da estátua do Barão.",
        presente:
          "Um círculo de bronze no chão, com latitude e longitude, marca o quilômetro zero de Pernambuco.",
      },
      {
        tipo: "pergunta",
        enunciado: "Quem doou o Marco Zero à cidade em 1938?",
        opcoes: ["A Prefeitura do Recife", "O Automóvel Clube de Pernambuco", "O Porto do Recife"],
        correta: 1,
        explicacao:
          "O obelisco foi doado pelo Automóvel Clube de Pernambuco em 31 de janeiro de 1938.",
      },
    ],
    fontes: [fontes.quintoAndar, fontes.wikipedia],
  },
  {
    id: "reforma-1999",
    ano: "1999",
    tema: "A reforma",
    titulo: "O Barão vai para a borda",
    local: "Praça do Marco Zero",
    texto: [
      "Em 1999, uma reforma ligada aos 500 anos do Brasil mudou a praça por completo. Árvores e bancos de madeira saíram, a vista para o mar se abriu, e a estátua do Barão e o Marco Zero foram levados para a borda. O Barão está hoje perto do Centro de Artesanato de Pernambuco.",
      "No centro, num piso de cerca de 7 mil metros quadrados, entrou a Rosa dos Ventos desenhada pelo pintor Cícero Dias: um círculo de 20 metros de diâmetro feito de quartzo e granito coloridos, com os pontos cardeais e nomes de astros.",
      "A mudança dividiu opiniões. Um estudo sobre a revitalização do bairro registra que muita gente só sentia ter chegado ao Recife Antigo quando encontrava o Barão olhando o mar, e critica a forma como a antiga pracinha foi arrasada.",
    ],
    narracao:
      "Em 1999, a praça foi redesenhada. O Barão e o Marco Zero foram para a borda, e o centro ganhou a Rosa dos Ventos de Cícero Dias, com vinte metros de diâmetro.",
    extensoes: [
      {
        tipo: "passado-presente",
        passado: "A estátua do Barão no centro, cercada de árvores e bancos de madeira.",
        presente: "A Rosa dos Ventos no centro de uma esplanada aberta; o Barão na borda da praça.",
      },
      {
        tipo: "curiosidade",
        texto:
          'A Rosa dos Ventos retoma o título do painel de 1931 de Cícero Dias, "Eu vi o mundo... Ele começava no Recife": o centro da praça vira o ponto de onde o mundo começa.',
      },
      {
        tipo: "reflexao",
        texto:
          "Quando uma cidade tira um monumento do centro e põe outro no lugar, o que ela está dizendo sobre o que quer lembrar?",
      },
    ],
    fontes: [
      fontes.folhaAntigoNovo,
      fontes.diarioBarao,
      fontes.algomais,
      fontes.quintoAndar,
      {
        titulo: "Localizando o espaço público: gentrification e cultura urbana",
        autor: "Universidade Federal de Sergipe (SIGAA)",
        url: "https://www.sigaa.ufs.br/sigaa/verProducao?idProducao=51442&key=670f7e6a1b0e5dcddb5cd7358c73875e",
      },
    ],
  },
  {
    id: "parque-2000",
    ano: "2000",
    tema: "Arte nos arrecifes",
    titulo: "O Parque das Esculturas",
    local: "Molhe do porto, em frente à praça",
    texto: [
      "Para os 500 anos do Brasil, a Prefeitura encomendou a Francisco Brennand um conjunto de esculturas para o molhe em frente ao Marco Zero. A ideia inicial era de 10 peças. Brennand doou mais de 90.",
      "O centro do conjunto é a Coluna de Cristal, com 32 metros de altura. Desde a inauguração, o parque virou um dos lugares mais visitados do Recife Antigo, com travessia de barco a partir da praça.",
    ],
    narracao:
      "Em frente à praça, nos arrecifes, fica o Parque das Esculturas de Francisco Brennand, inaugurado em 2000. O artista doou mais de noventa obras para o lugar.",
    extensoes: [
      {
        tipo: "curiosidade",
        texto:
          "O primeiro desenho da Coluna de Cristal causou polêmica e foi modificado pelo próprio artista.",
      },
      {
        tipo: "pergunta",
        enunciado: "Quantas obras Brennand doou ao Parque das Esculturas?",
        opcoes: ["10", "Mais de 90", "Mais de 500"],
        correta: 1,
        explicacao:
          "A encomenda previa 10 peças, mas Brennand doou mais de 90 obras ao parque, inaugurado em 2000.",
      },
    ],
    fontes: [
      fontes.folhaParque,
      {
        titulo: "Marco Zero",
        autor: "Lonely Planet",
        url: "https://www.lonelyplanet.com/brazil/the-northeast/recife/attractions/marco-zero/a/poi-sig/467000/363209",
      },
    ],
  },
  {
    id: "serpente-2020",
    ano: "2020",
    tema: "O caso da arte roubada",
    titulo: "A Serpente Marinha desaparece",
    local: "Parque das Esculturas",
    texto: [
      "Em 30 de novembro de 2020, partes de uma serpente marinha de bronze com cerca de 20 metros foram retiradas do Parque das Esculturas. Um pelicano e atobás também sumiram. Quem passeava de barco à noite contou ter ouvido barulho de metal e visto a luz de uma lanterna no molhe.",
      "A Polícia Civil abriu a Operação Serpente Marinha. A investigação concluiu que as obras foram cortadas em pedaços e vendidas como sucata no Recife e em Paulista, e que o metal terminou em Alagoas. Nenhuma peça foi recuperada. Cerca de dez pessoas foram indiciadas, entre elas comerciantes de sucata, por receptação.",
      "Não foi um caso isolado. Segundo o site #OxeRecife, 65 das 79 peças do parque foram levadas ao longo dos anos.",
    ],
    narracao:
      "Em novembro de 2020, a Serpente Marinha de bronze de Brennand foi arrancada do parque aos pedaços. A polícia descobriu que as obras viraram sucata. Nenhuma peça foi recuperada.",
    extensoes: [
      {
        tipo: "curiosidade",
        texto:
          "A operação policial recebeu o nome da própria obra furtada: Operação Serpente Marinha.",
      },
      {
        tipo: "pergunta",
        enunciado: "Qual foi o destino das peças da Serpente Marinha?",
        opcoes: [
          "Foram encontradas e reinstaladas",
          "Foram cortadas e vendidas como sucata",
          "Foram levadas para um museu",
        ],
        correta: 1,
        explicacao:
          "Segundo a Polícia Civil, as obras foram despedaçadas e vendidas em ferros-velhos do Recife e de Paulista, e não foram recuperadas.",
      },
      {
        tipo: "reflexao",
        texto:
          "Quem deve proteger a arte pública: a prefeitura, a polícia, os comerciantes de sucata, os moradores? O que cada um poderia ter feito de diferente?",
      },
    ],
    fontes: [
      fontes.diarioFurto,
      fontes.folhaParque,
      fontes.folhaSucata,
      fontes.folhaIndiciados,
      fontes.oxeRecife,
    ],
  },
  {
    id: "letras-2022",
    ano: "2022",
    tema: "Arrancado do chão",
    titulo: "As letras do Marco Zero",
    local: "Centro da praça",
    texto: [
      "Em 2022, a onda de furtos chegou ao próprio Marco Zero. Foram arrancadas letras que compõem a obra cravada no chão, no centro da praça. Elas eram de latão. Quase todas as outras peças furtadas na cidade naquele ano eram de bronze.",
      "A Prefeitura listou cinco obras atacadas, entre elas o busto de Frei Caneca, no bairro de São José, e anunciou que todas seriam repostas, com as letras do Marco Zero refeitas em latão. Danos ao patrimônio podem ser denunciados pelo telefone 156.",
    ],
    narracao:
      "Em 2022, até as letras de latão cravadas no chão do Marco Zero foram furtadas. A Prefeitura anunciou a reposição e pediu que a população denuncie danos ao patrimônio pelo telefone 156.",
    extensoes: [
      {
        tipo: "pergunta",
        enunciado: "De que material eram as letras furtadas do chão do Marco Zero?",
        opcoes: ["Bronze", "Latão", "Granito"],
        correta: 1,
        explicacao:
          "As letras eram de latão. As demais peças furtadas naquele período, como bustos e brasões, eram de bronze.",
      },
      {
        tipo: "reflexao",
        texto:
          "Para quem furta, uma letra de latão vale pelo peso do metal. Para a cidade, vale pela memória. Como fazer as pessoas enxergarem o segundo valor?",
      },
    ],
    fontes: [fontes.prefeitura2022, fontes.oxeRecife],
  },
];
