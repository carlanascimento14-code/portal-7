# 🌀 PORTAL 7 — O Último Caminho

Jogo interativo de aventura, fantasia e mistério no navegador, desenvolvido em **HTML, CSS, JavaScript, Python (Flask) e Inteligência Artificial** como projeto do desafio da **DIO**.

---

## 📖 Sobre o Projeto

Em **PORTAL 7 — O Último Caminho**, a jogadora desperta no mundo desconhecido de **Eldoria** e precisa atravessar três territórios misteriosos para encontrar o **Portal 7** e voltar ao mundo real:

1. **🌲 Floresta das Sombras** — Onde **Elowen** guarda os primeiros segredos e o enigma do arco de pedra.
2. **🏛️ Cidade dos Esquecidos** — Ruínas antigas onde **Mira**, a Bibliotecária Sombria, protege o Pergaminho Estelar.
3. **🌀 Reino dos Portais** — O santuário final vigiado por **Kaelen**, onde cada escolha e relíquia conquista um destino diferente.

---

## ✨ Funcionalidades

- **Tela inicial temática** com emblema animado do Portal 7 e personalização do nome da personagem principal.
- **Mapa interativo de Eldoria** destacando em tempo real o território atual.
- **Sistema de escolhas, missões e enigmas** com pontuação, barra de progresso e feedback visual.
- **Inventário dinâmico** com relíquias conquistadas (*Lanterna Astral*, *Cristal Lunar*, *Pergaminho Estelar*, *Chave de Ametista*).
- **Personagens ilustrados** que mudam conforme a cena da aventura.
- **Três finais diferentes** (*O Retorno Triunfal*, *A Nova Guardiã de Eldoria* e *Entre Dois Mundos*).
- **Assistente / Personagens com Inteligência Artificial:**
  - Interpreta Elowen, Mira, Kaelen e a Narradora de Eldoria.
  - Possui **memória da partida** e lê o **inventário e progresso reais** (nunca inventa itens que o jogador não conquistou).
  - Funciona **100% gratuito no modo local** por padrão e já está preparado para conectar opcionalmente a **API do Google Gemini** via arquivo `.env` no servidor.

---

## 🛠️ Tecnologias Utilizadas

| Camada | Tecnologias | Papel no Projeto |
| :--- | :--- | :--- |
| **Front-end** | HTML5, CSS3, JavaScript | Interface de fantasia, mapa, inventário, lógica de escolhas e chat. |
| **Back-end** | Python 3 + Flask | Servidor web local e rota segura `/api/chat` para a IA. |
| **Inteligência Artificial** | `ai_engine.py` (Modo Local + Gemini opcional) | Interpretação dos personagens com memória de contexto e regras de universo. |
| **Testes** | `unittest` (Python) | Testes automatizados das rotas, integridade do roteiro e regras da IA. |

---

## 📁 Estrutura de Pastas

```text
portal-7/
├── app.py                  # Servidor Flask e rota /api/chat
├── ai_engine.py            # Motor de IA (modo gratuito local + Gemini opcional via .env)
├── test_app.py             # Testes automatizados do jogo e da IA
├── requirements.txt        # Dependências Python (Flask)
├── .env.example            # Modelo de configuração para chave de API (opcional)
├── .gitignore              # Protege venv/ e .env de irem para o GitHub
├── templates/
│   └── index.html          # Estrutura da tela inicial, HUD, mapa, cenário e chat
└── static/
    ├── css/
    │   └── style.css       # Identidade visual (azul-escuro, roxo, brilhos ciano)
    ├── images/             # Retratos ilustrados dos personagens
    │   ├── hero.jpg
    │   ├── elowen.jpg
    │   ├── mira.jpg
    │   └── kaelen.jpg
    └── js/
        ├── story_data.js   # Roteiro dos 3 territórios, enigmas, itens e finais
        └── game.js         # Motor lógico no navegador e comunicação com a IA
```

---

## 🚀 Como Instalar e Executar no Windows

1. **Clone ou baixe este repositório** e abra a pasta `portal-7` no terminal:
   ```powershell
   cd portal-7
   ```
2. **Crie e ative o ambiente virtual do Python (`venv`):**
   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```
3. **Instale as dependências:**
   ```powershell
   pip install -r requirements.txt
   ```
4. **Execute o servidor do jogo:**
   ```powershell
   python app.py
   ```
5. **Abra no navegador:** acesse `http://127.0.0.1:5000`.

### 🤖 (Opcional) Conectando a API gratuita do Google Gemini
O jogo já funciona completo sem nenhuma chave de API. Caso queira ativar respostas generativas com o Gemini:
1. Copie o arquivo `.env.example` e renomeie a cópia para `.env`.
2. Cole sua chave em `GEMINI_API_KEY=...` (nunca envie o arquivo `.env` para o GitHub).

---

## 🧪 Como Rodar os Testes Automatizados

```powershell
python -m unittest test_app.py -v
```

---

## 👩‍💻 Autoria

Projeto desenvolvido como desafio prático da **DIO** para consolidar conhecimentos iniciais de **Engenharia de Software, Desenvolvimento Web (HTML/CSS/JS), Python com Flask e Inteligência Artificial**.
