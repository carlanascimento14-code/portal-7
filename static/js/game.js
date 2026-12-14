/* =========================================================
   MOTOR DO JOGO: PORTAL 7 — O ÚLTIMO CAMINHO
   Controla o estado da partida, escolhas, pontos e inventário.
   ========================================================= */

const gameState = {
  playerName: "Lyra",
  currentSceneId: "inicio_floresta",
  currentTerritory: "floresta",
  currentNpc: "Elowen, Guardião da Floresta",
  score: 0,
  progress: 10,
  inventory: [],
  visitedScenes: [],
  history: [],
  chatHistory: []
};

// Mapeia cada personagem ao seu retrato ilustrado
const RETRATOS_NPCS = {
  "Elowen, Guardião da Floresta": "/static/images/elowen.jpg",
  "Mira, a Bibliotecária Sombria": "/static/images/mira.jpg",
  "Kaelen, Guardião do Portal 7": "/static/images/kaelen.jpg",
  "Narradora de Eldoria": "/static/images/hero.jpg"
};

// Elementos principais da tela
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const btnStart = document.getElementById("btn-start-game");
const btnBackHome = document.getElementById("btn-back-home");
const playerNameInput = document.getElementById("player-name-input");

const hudHeroName = document.getElementById("hud-hero-name");
const hudScore = document.getElementById("hud-score");
const hudProgressBar = document.getElementById("hud-progress-bar");
const hudProgressText = document.getElementById("hud-progress-text");

const sceneCard = document.getElementById("scene-card");
const sceneTerritoryBadge = document.getElementById("scene-territory-badge");
const sceneMissionBadge = document.getElementById("scene-mission-badge");
const sceneTitle = document.getElementById("scene-title");
const sceneDescription = document.getElementById("scene-description");
const npcPortrait = document.getElementById("npc-portrait");
const npcNameEl = document.getElementById("npc-name");
const choicesContainer = document.getElementById("choices-container");
const feedbackBox = document.getElementById("choice-feedback");
const inventoryList = document.getElementById("inventory-list");

const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");
const aiStatusBadge = document.getElementById("ai-status-badge");

// Inicia ou reinicia uma nova partida
function iniciarNovaAventura() {
  const nomeDigitado = playerNameInput.value.trim();
  gameState.playerName = nomeDigitado || "Lyra";
  gameState.currentSceneId = "inicio_floresta";
  gameState.currentTerritory = "floresta";
  gameState.score = 0;
  gameState.progress = 10;
  gameState.inventory = [];
  gameState.visitedScenes = [];
  gameState.history = ["Iniciou a aventura em Eldoria."];
  gameState.chatHistory = [];

  chatMessages.innerHTML = "";
  adicionarMensagemNoChat(
    "npc",
    "Elowen, Guardião da Floresta",
    `Saudações, ${gameState.playerName}. Pergunte sobre os territórios, peça uma pista ou diga o que deseja fazer em Eldoria!`
  );

  esconderFeedback();
  startScreen.classList.remove("active");
  gameScreen.classList.add("active");

  renderizarCena(gameState.currentSceneId);
}

// Volta para a tela inicial
function voltarParaInicio() {
  gameScreen.classList.remove("active");
  startScreen.classList.add("active");
}

// Exibe a cena atual na tela
function renderizarCena(sceneId) {
  const cena = CENAS[sceneId];
  if (!cena) {
    return;
  }

  gameState.currentSceneId = sceneId;
  gameState.currentTerritory = cena.territorio;
  gameState.currentNpc = cena.npc;
  gameState.progress = cena.progresso;

  if (!gameState.visitedScenes.includes(sceneId)) {
    gameState.visitedScenes.push(sceneId);
  }

  const infoTerritorio = TERRITORIOS[cena.territorio];

  // Atualiza tema visual do cartão de cenário
  sceneCard.classList.remove("theme-floresta", "theme-cidade", "theme-portais");
  sceneCard.classList.add(infoTerritorio.temaCss);

  sceneTerritoryBadge.textContent = `${infoTerritorio.icone} ${infoTerritorio.nome}`;
  sceneMissionBadge.textContent = cena.missao;
  sceneTitle.textContent = cena.titulo;
  sceneDescription.textContent = cena.descricao;

  // Atualiza retrato e nome do personagem presente na cena
  npcNameEl.textContent = cena.npc;
  npcPortrait.src = RETRATOS_NPCS[cena.npc] || "/static/images/hero.jpg";
  npcPortrait.alt = cena.npc;

  atualizarHUD();
  atualizarMapa(cena.territorio);
  atualizarInventario();
  renderizarBotoesDeEscolha(cena);
}

// Cria os botões de escolha da cena atual
function renderizarBotoesDeEscolha(cena) {
  choicesContainer.innerHTML = "";

  // Se for uma tela final, mostra resumo e botão para jogar de novo
  if (cena.ehFinal) {
    const resumo = document.createElement("p");
    resumo.className = "ending-summary";
    resumo.textContent = `Aventura concluída por ${gameState.playerName} com ${gameState.score} pontos e ${gameState.inventory.length} relíquia(s).`;
    choicesContainer.appendChild(resumo);

    const btnReplay = document.createElement("button");
    btnReplay.type = "button";
    btnReplay.className = "choice-btn";
    btnReplay.textContent = "🔄 Jogar Novamente e Descobrir Outro Final";
    btnReplay.addEventListener("click", voltarParaInicio);
    choicesContainer.appendChild(btnReplay);
    return;
  }

  cena.escolhas.forEach((escolha) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "choice-btn";

    // Verifica se o jogador tem os itens necessários para essa escolha
    const faltamItens = obterItensFaltantes(escolha.itensObrigatorios);
    if (faltamItens.length > 0) {
      botao.textContent = `${escolha.texto} (Requer: ${faltamItens.join(", ")})`;
    } else {
      botao.textContent = escolha.texto;
    }

    botao.addEventListener("click", () => processarEscolha(escolha));
    choicesContainer.appendChild(botao);
  });
}

// Verifica se falta algum item obrigatório
function obterItensFaltantes(itensObrigatorios) {
  if (!itensObrigatorios || itensObrigatorios.length === 0) {
    return [];
  }
  return itensObrigatorios.filter((item) => !gameState.inventory.includes(item));
}

// Executa a escolha clicada pelo jogador
function processarEscolha(escolha) {
  const faltamItens = obterItensFaltantes(escolha.itensObrigatorios);
  if (faltamItens.length > 0) {
    mostrarFeedback(
      `Você ainda não possui: ${faltamItens.join(", ")}. Explore melhor ou tente outro caminho!`,
      "erro"
    );
    return;
  }

  // Atualiza pontuação (sem deixar ficar negativa)
  if (typeof escolha.pontos === "number") {
    gameState.score = Math.max(0, gameState.score + escolha.pontos);
  }

  // Bônus se já tiver um item específico no inventário
  if (
    escolha.bonusSeItem &&
    gameState.inventory.includes(escolha.bonusSeItem.item)
  ) {
    gameState.score += escolha.bonusSeItem.pontosExtras;
  }

  // Adiciona item encontrado ao inventário sem duplicar
  if (escolha.darItem && !gameState.inventory.includes(escolha.darItem)) {
    gameState.inventory.push(escolha.darItem);
  }

  // Registra no histórico para a memória da aventura (e para a IA na Etapa 4)
  gameState.history.push(escolha.texto);
  if (gameState.history.length > 8) {
    gameState.history.shift();
  }

  if (escolha.feedback) {
    const tipo = escolha.proximaCena ? "sucesso" : "erro";
    mostrarFeedback(escolha.feedback, tipo);
  } else {
    esconderFeedback();
  }

  if (escolha.proximaCena) {
    renderizarCena(escolha.proximaCena);
  } else {
    atualizarHUD();
  }
}

// Atualiza pontuação, progresso e nome na barra superior
function atualizarHUD() {
  hudHeroName.textContent = `Personagem: ${gameState.playerName}`;
  hudScore.textContent = `${gameState.score} pts`;
  hudProgressBar.style.width = `${gameState.progress}%`;
  hudProgressText.textContent = `${gameState.progress}%`;
}

// Destaca o território atual no mapa lateral
function atualizarMapa(territoryId) {
  Object.values(TERRITORIOS).forEach((territorio) => {
    const elemento = document.getElementById(territorio.mapId);
    if (elemento) {
      elemento.classList.remove("active-territory");
    }
  });

  const ativo = TERRITORIOS[territoryId];
  if (ativo) {
    const elAtivo = document.getElementById(ativo.mapId);
    if (elAtivo) {
      elAtivo.classList.add("active-territory");
    }
  }
}

// Mostra os objetos encontrados no inventário
function atualizarInventario() {
  inventoryList.innerHTML = "";

  if (gameState.inventory.length === 0) {
    const vazio = document.createElement("p");
    vazio.className = "empty-note";
    vazio.textContent = "Nenhum objeto encontrado ainda.";
    inventoryList.appendChild(vazio);
    return;
  }

  gameState.inventory.forEach((item) => {
    const badge = document.createElement("span");
    badge.className = "inventory-item";
    badge.textContent = `✨ ${item}`;
    inventoryList.appendChild(badge);
  });
}

function mostrarFeedback(mensagem, tipo) {
  feedbackBox.textContent = mensagem;
  feedbackBox.className = `choice-feedback ${tipo}`;
  feedbackBox.hidden = false;
}

function esconderFeedback() {
  feedbackBox.hidden = true;
  feedbackBox.textContent = "";
}

// Liga os botões principais
btnStart.addEventListener("click", iniciarNovaAventura);
btnBackHome.addEventListener("click", voltarParaInicio);

// Adiciona uma mensagem visual na caixa de diálogo
function adicionarMensagemNoChat(papel, autor, texto) {
  const bolha = document.createElement("div");
  bolha.className = `chat-bubble ${papel}`;

  const titulo = document.createElement("strong");
  titulo.textContent = `${autor}: `;

  const conteudo = document.createTextNode(texto);
  bolha.appendChild(titulo);
  bolha.appendChild(conteudo);

  chatMessages.appendChild(bolha);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Envia a pergunta do jogador para o servidor Python (IA)
async function enviarMensagemIA(evento) {
  evento.preventDefault();
  const texto = chatInput.value.trim();
  if (!texto) {
    return;
  }

  chatInput.value = "";
  adicionarMensagemNoChat("user", gameState.playerName, texto);

  try {
    const resposta = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: texto,
        context: window.getPortal7Context(),
        chatHistory: gameState.chatHistory
      })
    });

    const dados = await resposta.json();
    if (!resposta.ok || !dados.reply) {
      adicionarMensagemNoChat(
        "npc",
        "Narradora de Eldoria",
        dados.error || "Não foi possível ouvir a resposta mágica agora."
      );
      return;
    }

    aiStatusBadge.textContent = dados.mode || "IA Ativa";
    adicionarMensagemNoChat("npc", gameState.currentNpc, dados.reply);

    // Guarda na memória da partida (últimas 10 falas)
    gameState.chatHistory.push({ role: "user", text: texto });
    gameState.chatHistory.push({ role: "npc", text: dados.reply });
    if (gameState.chatHistory.length > 10) {
      gameState.chatHistory = gameState.chatHistory.slice(-10);
    }
  } catch (erro) {
    adicionarMensagemNoChat(
      "npc",
      "Narradora de Eldoria",
      "A conexão com o servidor de Eldoria falhou. Verifique se o Python está rodando."
    );
  }
}

chatForm.addEventListener("submit", enviarMensagemIA);

// Exporta o contexto atual para uso da IA (Etapa 4)
window.getPortal7Context = function () {
  const cena = CENAS[gameState.currentSceneId];
  return {
    playerName: gameState.playerName,
    territory: TERRITORIOS[gameState.currentTerritory].nome,
    sceneTitle: cena ? cena.titulo : "",
    sceneDescription: cena ? cena.descricao : "",
    npc: gameState.currentNpc,
    score: gameState.score,
    progress: gameState.progress,
    inventory: [...gameState.inventory],
    history: [...gameState.history]
  };
};
