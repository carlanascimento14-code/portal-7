from flask import Flask, jsonify, render_template, request
from ai_engine import gerar_resposta_ia

# Cria a aplicação web usando o Flask
app = Flask(__name__)


# Define o que acontece quando o jogador acessa o endereço principal ("/")
@app.route("/")
def inicio():
    return render_template("index.html")


# Rota segura no servidor para conversar com a IA sem expor chaves no navegador
@app.route("/api/chat", methods=["POST"])
def conversar_com_ia():
    dados = request.get_json(silent=True) or {}
    mensagem = str(dados.get("message", "")).strip()
    contexto = dados.get("context") or {}
    historico_chat = dados.get("chatHistory") or []

    if not mensagem:
        return jsonify({"error": "Digite uma mensagem para conversar com o personagem."}), 400

    resultado = gerar_resposta_ia(mensagem, contexto, historico_chat)
    return jsonify(resultado)


# Garante que o servidor só inicie quando executarmos este arquivo diretamente
if __name__ == "__main__":
    app.run(debug=True)
