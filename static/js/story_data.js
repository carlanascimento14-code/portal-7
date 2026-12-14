/* =========================================================
   ROTEIRO DO JOGO: PORTAL 7 — O ÚLTIMO CAMINHO
   Aqui ficam guardados os territórios, cenas, enigmas e finais.
   ========================================================= */

const TERRITORIOS = {
  floresta: {
    nome: "Floresta das Sombras",
    icone: "🌲",
    temaCss: "theme-floresta",
    mapId: "map-floresta"
  },
  cidade: {
    nome: "Cidade dos Esquecidos",
    icone: "🏛️",
    temaCss: "theme-cidade",
    mapId: "map-cidade"
  },
  portais: {
    nome: "Reino dos Portais",
    icone: "🌀",
    temaCss: "theme-portais",
    mapId: "map-portais"
  }
};

const CENAS = {
  // -------------------------------------------------------
  // TERRITÓRIO 1: FLORESTA DAS SOMBRAS
  // -------------------------------------------------------
  inicio_floresta: {
    territorio: "floresta",
    missao: "Missão 1: Despertar em Eldoria",
    titulo: "O Despertar sob a Névoa Violeta",
    progresso: 10,
    npc: "Elowen, Guardião da Floresta",
    descricao:
      "Você abre os olhos em uma clareira cercada por árvores gigantes que brilham com uma luz azulada suave. À frente, um arco de pedra antigo pulsa com runas misteriosas, e uma figura encapuzada observa você em silêncio.",
    escolhas: [
      {
        texto: "🗣️ Aproximar-se e conversar com o Guardião Elowen",
        proximaCena: "guardiao_floresta",
        pontos: 10
      },
      {
        texto: "🌲 Explorar a trilha luminosa à direita antes de falar com alguém",
        proximaCena: "trilha_escura",
        pontos: 10
      },
      {
        texto: "🔍 Ir direto examinar o arco de pedra com runas",
        proximaCena: "enigma_arco",
        pontos: 5
      }
    ]
  },

  guardiao_floresta: {
    territorio: "floresta",
    missao: "Missão 1: Ouvir o Guardião",
    titulo: "As Palavras de Elowen",
    progresso: 20,
    npc: "Elowen, Guardião da Floresta",
    descricao:
      "Elowen abaixa o capuz e revela olhos prateados. 'Bem-vinda a Eldoria, viajante. Para voltar ao seu mundo, você precisa alcançar o Portal 7, no Reino dos Portais. Primeiro, decifre o arco da clareira — e se quiser minha ajuda, procure algo brilhante na trilha à direita.'",
    escolhas: [
      {
        texto: "🌲 Seguir pela trilha à direita para procurar o objeto brilhante",
        proximaCena: "trilha_escura",
        pontos: 10
      },
      {
        texto: "🔍 Ir ao arco de pedra tentar o enigma agora",
        proximaCena: "enigma_arco",
        pontos: 5
      }
    ]
  },

  trilha_escura: {
    territorio: "floresta",
    missao: "Exploração da Floresta",
    titulo: "O Baú Coberto de Musgo",
    progresso: 25,
    npc: "Narradora de Eldoria",
    descricao:
      "Entre raízes retorcidas, você encontra um pequeno baú antigo emitindo um brilho ciano. Ao abri-lo, descobre uma Lanterna Astral que ilumina caminhos ocultos na escuridão!",
    escolhas: [
      {
        texto: "✨ Guardar a Lanterna Astral e seguir para o arco de pedra",
        proximaCena: "enigma_arco",
        pontos: 15,
        darItem: "Lanterna Astral"
      }
    ]
  },

  enigma_arco: {
    territorio: "floresta",
    missao: "Enigma 1: O Segredo do Arco",
    titulo: "O Arco das Runas Sussurrantes",
    progresso: 35,
    npc: "Elowen, Guardião da Floresta",
    descricao:
      "As runas do arco se acendem e uma voz ancestral ecoa pela floresta: 'Para ganhar o Cristal Lunar e cruzar para a Cidade dos Esquecidos, responda: Não tenho boca, mas respondo ao seu chamado; não tenho corpo, mas vivo nas florestas e cavernas. O que sou eu?'",
    escolhas: [
      {
        texto: "💨 Responder: O Vento",
        proximaCena: null,
        pontos: -5,
        feedback: "As runas piscam em vermelho. 'O vento sopra sem ser chamado. Tente novamente!'"
      },
      {
        texto: "🔊 Responder: O Eco",
        proximaCena: "ponte_floresta",
        pontos: 30,
        darItem: "Cristal Lunar",
        feedback: "Correto! O arco se ilumina e você conquista o Cristal Lunar!"
      },
      {
        texto: "🌑 Responder: A Sombra",
        proximaCena: null,
        pontos: -5,
        feedback: "As runas tremem negativamente. 'A sombra não responde com som. Pense mais uma vez!'"
      }
    ]
  },

  ponte_floresta: {
    territorio: "floresta",
    missao: "Passagem Desbloqueada",
    titulo: "A Ponte de Luz Violeta",
    progresso: 45,
    npc: "Elowen, Guardião da Floresta",
    descricao:
      "Com o Cristal Lunar em mãos, uma ponte translúcida surge sobre o abismo da floresta. Ao longe, torres antigas flutuam sob a névoa: é a Cidade dos Esquecidos.",
    escolhas: [
      {
        texto: "🏛️ Atravessar a ponte rumo à Cidade dos Esquecidos",
        proximaCena: "entrada_cidade",
        pontos: 15
      }
    ]
  },

  // -------------------------------------------------------
  // TERRITÓRIO 2: CIDADE DOS ESQUECIDOS
  // -------------------------------------------------------
  entrada_cidade: {
    territorio: "cidade",
    missao: "Missão 2: Explorar a Cidade",
    titulo: "Os Portões da Cidade dos Esquecidos",
    progresso: 55,
    npc: "Mira, a Bibliotecária Sombria",
    descricao:
      "Ruínas de mármore escuro cercam ruas silenciosas onde lanternas flutuam sem fogo. Perto da grande biblioteca quebrada, Mira tenta ler tábuas apagadas pelo tempo.",
    escolhas: [
      {
        texto: "📚 Ajudar Mira a decifrar as tábuas da biblioteca",
        proximaCena: "biblioteca_mira",
        pontos: 15
      },
      {
        texto: "🗿 Ir direto à Praça das Estátuas buscar o próximo portal",
        proximaCena: "enigma_cidade",
        pontos: 5
      }
    ]
  },

  biblioteca_mira: {
    territorio: "cidade",
    missao: "Missão 2: Memórias da Biblioteca",
    titulo: "O Pergaminho Estelar",
    progresso: 65,
    npc: "Mira, a Bibliotecária Sombria",
    descricao:
      "Mira sorri aliviada com sua ajuda. Ao iluminar as inscrições antigas, você revela um mapa astral perdido: 'Guarde este Pergaminho Estelar! Na Praça das Estátuas, lembre-se: somente a Estrela Polar guia quem deseja voltar para casa.'",
    escolhas: [
      {
        texto: "✨ Pegar o Pergaminho Estelar e ir para a Praça das Estátuas",
        proximaCena: "enigma_cidade",
        pontos: 20,
        darItem: "Pergaminho Estelar",
        bonusSeItem: { item: "Lanterna Astral", pontosExtras: 15 }
      }
    ]
  },

  enigma_cidade: {
    territorio: "cidade",
    missao: "Enigma 2: O Selo da Praça",
    titulo: "A Praça das Três Estátuas",
    progresso: 75,
    npc: "Mira, a Bibliotecária Sombria",
    descricao:
      "No centro da praça há três pedestais luminosos que guardam a Chave de Ametista necessária para abrir o caminho até o Reino dos Portais. Qual símbolo você deve tocar?",
    escolhas: [
      {
        texto: "🌟 Tocar o pedestal da Estrela Polar",
        proximaCena: "chegada_portais",
        pontos: 30,
        darItem: "Chave de Ametista",
        feedback: "Um feixe azulado corta o céu! Você conquistou a Chave de Ametista!"
      },
      {
        texto: "🌒 Tocar o pedestal da Lua Quebrada",
        proximaCena: null,
        pontos: -5,
        feedback: "O pedestal esfria rapidamente. Essa não é a constelação certa!"
      },
      {
        texto: "☀️ Tocar o pedestal do Eclipse Dourado",
        proximaCena: null,
        pontos: -5,
        feedback: "Um trovão distante ecoa. Tente outro símbolo!"
      }
    ]
  },

  // -------------------------------------------------------
  // TERRITÓRIO 3: REINO DOS PORTAIS
  // -------------------------------------------------------
  chegada_portais: {
    territorio: "portais",
    missao: "Missão Final: O Portal 7",
    titulo: "O Santuário do Reino dos Portais",
    progresso: 90,
    npc: "Kaelen, Guardião do Portal 7",
    descricao:
      "Você chega a um salão suspenso entre estrelas roxas e azuis. Diante de você brilha o majestoso Portal 7, vigiado por Kaelen. Ao lado dele, um vórtice instável gira em silêncio. Chegou a hora da sua decisão final.",
    escolhas: [
      {
        texto: "🌀 Ativar o Portal 7 usando o Cristal Lunar e a Chave de Ametista",
        proximaCena: "final_triunfal",
        pontos: 40,
        itensObrigatorios: ["Cristal Lunar", "Chave de Ametista"]
      },
      {
        texto: "🛡️ Aceitar o convite de Kaelen e tornar-se Guardiã de Eldoria",
        proximaCena: "final_guardia",
        pontos: 25
      },
      {
        texto: "⚡ Arriscar saltar no vórtice instável sem usar as relíquias",
        proximaCena: "final_perdida",
        pontos: 5
      }
    ]
  },

  // -------------------------------------------------------
  // FINAIS DO JOGO
  // -------------------------------------------------------
  final_triunfal: {
    territorio: "portais",
    missao: "Fim da Jornada",
    titulo: "🏆 Final Verdadeiro: O Retorno Triunfal",
    progresso: 100,
    npc: "Kaelen, Guardião do Portal 7",
    ehFinal: true,
    descricao:
      "Ao unir o Cristal Lunar e a Chave de Ametista, o Portal 7 explode em luz ciano e violeta. Kaelen se curva em respeito enquanto você atravessa o último caminho e desperta em segurança no mundo real, levando para sempre as memórias de Eldoria.",
    escolhas: []
  },

  final_guardia: {
    territorio: "portais",
    missao: "Fim Alternativo",
    titulo: "🔮 Final Nobre: A Nova Guardiã de Eldoria",
    progresso: 100,
    npc: "Kaelen, Guardião do Portal 7",
    ehFinal: true,
    descricao:
      "Você escolhe permanecer em Eldoria para proteger o equilíbrio entre os três territórios. Os portais brilham em harmonia ao seu comando, e seu nome passa a ecoar nas lendas da Floresta das Sombras e da Cidade dos Esquecidos.",
    escolhas: []
  },

  final_perdida: {
    territorio: "portais",
    missao: "Fim Misterioso",
    titulo: "🌌 Final Misterioso: Entre Dois Mundos",
    progresso: 100,
    npc: "Narradora de Eldoria",
    ehFinal: true,
    descricao:
      "Sem a proteção das relíquias no Portal 7, o vórtice instável transporta você para uma dimensão paralela desconhecida. Você sobrevive, mas a busca pelo verdadeiro caminho de volta apenas recomeça...",
    escolhas: []
  }
};
