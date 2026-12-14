"""
Motor de Inteligência Artificial de PORTAL 7 — O Último Caminho.

Funciona em dois modos:
1. Modo Gratuito Local (padrão): responde usando a personalidade de cada
   personagem, o estado real do jogo (inventário, território, progresso) e a
   memória da conversa, sem exigir chave de API nem internet.
2. Modo API Gemini (opcional): se existir uma chave GEMINI_API_KEY no arquivo
   .env do servidor, usa o modelo Gemini respeitando exatamente as mesmas regras
   de universo e inventário.
"""

import json
import os
import random
import urllib.error
import urllib.request


def carregar_chave_env():
    """Lê variáveis de um arquivo .env local, se existir, sem depender de extras."""
    caminho_env = os.path.join(os.path.dirname(__file__), ".env")
    if os.path.exists(caminho_env):
        with open(caminho_env, "r", encoding="utf-8") as arquivo:
            for linha in arquivo:
                linha = linha.strip()
                if not linha or linha.startswith("#") or "=" not in linha:
                    continue
                chave, valor = linha.split("=", 1)
                chave = chave.strip()
                valor = valor.strip().strip('"').strip("'")
                if chave and chave not in os.environ:
                    os.environ[chave] = valor


def montar_prompt_sistema(contexto):
    """Cria as instruções rígidas para a IA respeitar Eldoria e o progresso real."""
    inventario = contexto.get("inventory") or []
    itens_texto = ", ".join(inventario) if inventario else "Nenhum objeto encontrado ainda"
    historico = contexto.get("history") or []
    historico_texto = " | ".join(historico[-5:]) if historico else "Acabou de despertar em Eldoria"

    return (
        f"Você está interpretando '{contexto.get('npc', 'Narradora de Eldoria')}' "
        f"no jogo de fantasia 'PORTAL 7 — O Último Caminho'.\n"
        f"Jogador(a): {contexto.get('playerName', 'Lyra')}\n"
        f"Território atual: {contexto.get('territory', 'Floresta das Sombras')}\n"
        f"Cena atual: {contexto.get('sceneTitle', '')} — {contexto.get('sceneDescription', '')}\n"
        f"Pontuação: {contexto.get('score', 0)} | Progresso: {contexto.get('progress', 10)}%\n"
        f"Inventário REAL do jogador: {itens_texto}\n"
        f"Acontecimentos recentes: {historico_texto}\n\n"
        "REGRAS OBRIGATÓRIAS:\n"
        "1. Responda sempre em português do Brasil, em 2 a 4 frases envolventes.\n"
        "2. Mantenha a personalidade do personagem atual.\n"
        "3. NUNCA invente objetos que não estejam no Inventário REAL listado acima.\n"
        "4. Nunca ignore onde o jogador está nem estrague a surpresa dando a resposta direta logo de cara sem que ele tente pensar.\n"
        "5. Se o jogador propuser uma ação inesperada, descreva uma consequência coerente com Eldoria."
    )


def responder_com_gemini(mensagem_usuario, contexto, chat_history):
    """Tenta chamar a API gratuita do Google Gemini usando a chave do servidor."""
    carregar_chave_env()
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        return None

    modelo = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash").strip()
    url = (
        f"https://generativelanguage.googleapis.com/v1beta/models/"
        f"{modelo}:generateContent?key={api_key}"
    )

    conversa_recente = []
    for item in (chat_history or [])[-6:]:
        papel = "user" if item.get("role") == "user" else "model"
        conversa_recente.append({
            "role": papel,
            "parts": [{"text": str(item.get("text", ""))}]
        })

    conversa_recente.append({
        "role": "user",
        "parts": [{"text": mensagem_usuario}]
    })

    corpo = {
        "systemInstruction": {
            "parts": [{"text": montar_prompt_sistema(contexto)}]
        },
        "contents": conversa_recente,
        "generationConfig": {
            "temperature": 0.8,
            "maxOutputTokens": 260
        }
    }

    requisicao = urllib.request.Request(
        url,
        data=json.dumps(corpo).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )

    try:
        with urllib.request.urlopen(requisicao, timeout=12) as resposta:
            dados = json.loads(resposta.read().decode("utf-8"))
        candidatos = dados.get("candidates", [])
        if candidatos:
            partes = candidatos[0].get("content", {}).get("parts", [])
            if partes and "text" in partes[0]:
                return partes[0]["text"].strip()
    except (urllib.error.URLError, urllib.error.HTTPError, KeyError, json.JSONDecodeError, TimeoutError):
        return None

    return None


def _estilo_personagem(npc):
    """Retorna aberturas variadas para dar voz única a cada personagem."""
    estilos = {
        "Elowen, Guardião da Floresta": [
            "As folhas prateadas balançam quando Elowen responde:",
            "Elowen inclina o cajado luminoso e murmura:",
            "Com voz calma como o vento entre os pinheiros, Elowen diz:"
        ],
        "Mira, a Bibliotecária Sombria": [
            "Mira ajusta os óculos antigos entre os pergaminhos:",
            "Com um brilho curioso nos olhos violetas, Mira explica:",
            "Mira fecha um livro empoeirado e sussurra:"
        ],
        "Kaelen, Guardião do Portal 7": [
            "A armadura rúnica de Kaelen pulsa em ciano enquanto ele declara:",
            "Diante do vórtice estelar, Kaelen responde com firmeza:",
            "Kaelen cruza os braços diante do Portal 7 e afirma:"
        ],
    }
    opcoes = estilos.get(npc, [
        "A voz da Narradora de Eldoria ecoa suave ao seu redor:",
        "Entre brilhos violetas no ar, Eldoria parece responder:"
    ])
    return random.choice(opcoes)


def responder_modo_local(mensagem_usuario, contexto, chat_history):
    """Motor narrativo gratuito e fiel ao estado real da partida."""
    texto = mensagem_usuario.lower().strip()
    jogador = contexto.get("playerName", "Viajante")
    npc = contexto.get("npc", "Narradora de Eldoria")
    territorio = contexto.get("territory", "Floresta das Sombras")
    cena = contexto.get("sceneTitle", "")
    inventario = contexto.get("inventory") or []
    pontos = contexto.get("score", 0)
    progresso = contexto.get("progress", 10)
    abertura = _estilo_personagem(npc)

    # 1. Perguntas sobre inventário, itens ou pontuação (nunca inventa nada!)
    if any(p in texto for p in ["inventário", "inventario", "mochila", "itens", "item", "objeto", "relíquia", "reliquia", "tenho", "ponto", "progresso"]):
        if inventario:
            lista = ", ".join(inventario)
            return (
                f"{abertura} '{jogador}, olhando para o que você realmente conquistou até agora, "
                f"você carrega: {lista}. Sua pontuação atual é {pontos} pontos e você já completou {progresso}% da jornada.'"
            )
        return (
            f"{abertura} '{jogador}, sua mochila ainda está vazia! Você ainda não conquistou nenhuma relíquia, "
            f"soma {pontos} pontos e está com {progresso}% de progresso em {territorio}. Explore as opções da cena para encontrar objetos reais.'"
        )

    # 2. Pedidos de continuação usando a memória recente da conversa
    if any(
        p in texto
        for p in [
            "explica",
            "explicar",
            "explique",
            "fale mais",
            "fala mais",
            "detalhe",
            "e depois",
            "por quê",
            "por que",
            "como assim",
        ]
    ) and chat_history:
        ultima_fala = ""
        for item in reversed(chat_history):
            if item.get("role") == "npc":
                ultima_fala = item.get("text", "")
                break
        if ultima_fala:
            return (
                f"{abertura} 'Continuando o que conversamos há pouco aqui em {territorio}: "
                f"preste atenção às palavras-chave da cena \"{cena}\". Cada escolha muda o que você descobre antes do Portal 7.'"
            )

    # 3. Pedidos de pista / enigma / ajuda na cena atual
    if any(p in texto for p in ["dica", "pista", "enigma", "ajuda", "resolver", "resposta", "portal 7", "o que faço", "o que fazer"]):
        if "Arco" in cena:
            return (
                f"{abertura} 'Ouça bem o enigma do arco, {jogador}: pense no som que volta quando você grita em uma caverna ou floresta. "
                "Ele não tem boca nem corpo, mas repete sua voz!'"
            )
        if "Praça" in cena or "Estátuas" in cena:
            dica_pergaminho = (
                "Como você já possui o Pergaminho Estelar, lembre-se da pista de Mira: "
                if "Pergaminho Estelar" in inventario
                else "Mesmo sem o Pergaminho Estelar da biblioteca, observe o céu noturno: "
            )
            return (
                f"{abertura} '{dica_pergaminho}a constelação que sempre aponta o rumo para casa "
                "é a Estrela Polar.'"
            )
        if "Portal" in territorio or "Santuário" in cena:
            faltando = [r for r in ["Cristal Lunar", "Chave de Ametista"] if r not in inventario]
            if not faltando:
                return (
                    f"{abertura} 'Você já carrega o Cristal Lunar e a Chave de Ametista, {jogador}! "
                    "Agora pode ativar o Portal 7 para voltar ao mundo real — ou escolher um destino alternativo em Eldoria.'"
                )
            return (
                f"{abertura} 'Para abrir o Portal 7 em segurança, ainda falta: {', '.join(faltando)}. "
                "Sem as relíquias, apenas os caminhos alternativos estarão disponíveis.'"
            )
        return (
            f"{abertura} 'Em {territorio}, examine os arredores com calma antes de avançar rápido demais. "
            "Objetos escondidos nas trilhas e bibliotecas costumam render bônus preciosos!'"
        )

    # 4. Perguntas sobre a história e os 3 territórios
    if any(p in texto for p in ["floresta", "sombras"]):
        return (
            f"{abertura} 'A Floresta das Sombras é o primeiro território de Eldoria. Suas árvores guardam energia antiga "
            "e o arco de pedra onde mora o Cristal Lunar.'"
        )
    if any(p in texto for p in ["cidade", "esquecidos", "mira", "biblioteca"]):
        return (
            f"{abertura} 'A Cidade dos Esquecidos foi erguida por antigos viajantes que tentaram mapear os portais. "
            "Mira ainda protege lá as tábuas e o Pergaminho Estelar.'"
        )
    if any(p in texto for p in ["reino", "portais", "eldoria", "mundo", "kaelen", "voltar"]):
        return (
            f"{abertura} 'Eldoria liga vários mundos perdidos. O Reino dos Portais fica no topo da jornada, "
            "onde Kaelen vigia o Portal 7 — a única passagem estável de volta ao seu mundo real.'"
        )

    # 5. Reações a ações inesperadas digitadas pelo jogador
    if any(p in texto for p in ["ataco", "atacar", "luto", "lutar", "espada", "bato", "destruir", "quebro"]):
        return (
            f"{abertura} 'Você tenta agir com força em {territorio}, mas uma barreira de luz violeta absorve o impacto! "
            f"Em Eldoria, a violência apenas desperta as sombras; sabedoria e atenção às pistas abrem muito mais caminhos, {jogador}.'"
        )
    if any(p in texto for p in ["fujo", "fugir", "corro", "correr", "escalo", "escalar", "pulo", "pular"]):
        return (
            f"{abertura} 'Você dispara por entre a névoa de {territorio}, mas a magia do lugar sempre traz você de volta ao ponto da escolha. "
            f"Enquanto estiver na cena \"{cena}\", somente uma decisão real mudará o seu rumo.'"
        )
    if any(p in texto for p in ["canto", "cantar", "danço", "dançar", "sorrio", "olá", "oi", "tudo bem", "quem é você", "quem e voce"]):
        return (
            f"{abertura} 'Saudações, {jogador}! Estou acompanhando seus passos em {territorio}. "
            f"Vejo que você está em \"{cena}\" com {pontos} pontos. Pergunte sobre o lugar ou peça uma pista quando precisar!'"
        )

    # 6. Resposta contextual padrão com variação por partida
    respostas_gerais = [
        f"{abertura} 'Interessante você mencionar isso em {territorio}, {jogador}. Aqui em \"{cena}\", cada detalhe importa — observe bem suas opções ou me peça uma pista.'",
        f"{abertura} 'O ar violeta vibra com a sua pergunta, {jogador}. Lembre-se de que você está com {progresso}% da jornada concluída e {len(inventario)} objeto(s) na mochila.'",
        f"{abertura} 'Escuto suas palavras com atenção. Se quiser saber mais sobre a Floresta das Sombras, a Cidade dos Esquecidos, o Portal 7 ou seu inventário, é só perguntar!'"
    ]
    return random.choice(respostas_gerais)


def gerar_resposta_ia(mensagem_usuario, contexto, chat_history):
    """Escolhe o modo Gemini (se houver chave no .env) ou o modo gratuito local."""
    resposta_gemini = responder_com_gemini(mensagem_usuario, contexto, chat_history)
    if resposta_gemini:
        return {"reply": resposta_gemini, "mode": "Gemini API"}

    resposta_local = responder_modo_local(mensagem_usuario, contexto, chat_history)
    return {"reply": resposta_local, "mode": "IA Narrativa Local (Gratuita)"}
