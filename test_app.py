import json
import os
import re
import unittest

import app as portal7_app


class Portal7TestCase(unittest.TestCase):
    def setUp(self):
        self.client = portal7_app.app.test_client()
        self.base_dir = os.path.dirname(os.path.abspath(__file__))

    def test_rotas_principais_e_estaticos(self):
        rotas = [
            "/",
            "/static/css/style.css",
            "/static/js/story_data.js",
            "/static/js/game.js",
            "/static/images/hero.jpg",
            "/static/images/elowen.jpg",
            "/static/images/mira.jpg",
            "/static/images/kaelen.jpg",
        ]
        for rota in rotas:
            with self.client.get(rota) as resposta:
                self.assertEqual(resposta.status_code, 200, f"Falha ao carregar {rota}")

        with self.client.get("/") as pagina:
            html = pagina.get_data(as_text=True)
        self.assertIn("PORTAL 7", html)
        self.assertIn("Floresta das Sombras", html)
        self.assertIn("Cidade dos Esquecidos", html)
        self.assertIn("Reino dos Portais", html)

    def test_chat_rejeita_mensagem_vazia(self):
        resposta = self.client.post("/api/chat", json={"message": "   ", "context": {}})
        self.assertEqual(resposta.status_code, 400)

    def test_ia_respeita_inventario_real_sem_inventar(self):
        # Inventário vazio
        resp_vazio = self.client.post(
            "/api/chat",
            json={
                "message": "O que tenho no meu inventário?",
                "context": {
                    "playerName": "Lyra",
                    "territory": "Floresta das Sombras",
                    "sceneTitle": "O Despertar sob a Névoa Violeta",
                    "npc": "Elowen, Guardião da Floresta",
                    "score": 0,
                    "progress": 10,
                    "inventory": [],
                },
            },
        )
        self.assertEqual(resp_vazio.status_code, 200)
        texto_vazio = resp_vazio.get_json()["reply"]
        self.assertIn("vazia", texto_vazio.lower())
        self.assertNotIn("Cristal Lunar", texto_vazio)

        # Inventário com relíquias conquistadas
        resp_itens = self.client.post(
            "/api/chat",
            json={
                "message": "O que tenho na mochila?",
                "context": {
                    "playerName": "Lyra",
                    "territory": "Reino dos Portais",
                    "sceneTitle": "O Santuário do Reino dos Portais",
                    "npc": "Kaelen, Guardião do Portal 7",
                    "score": 120,
                    "progress": 90,
                    "inventory": ["Cristal Lunar", "Chave de Ametista"],
                },
            },
        )
        self.assertEqual(resp_itens.status_code, 200)
        texto_itens = resp_itens.get_json()["reply"]
        self.assertIn("Cristal Lunar", texto_itens)
        self.assertIn("Chave de Ametista", texto_itens)

    def test_ia_pistas_memoria_e_acoes_inesperadas(self):
        # Pista do enigma do arco
        resp_pista = self.client.post(
            "/api/chat",
            json={
                "message": "Me dê uma dica do enigma",
                "context": {
                    "playerName": "Lyra",
                    "territory": "Floresta das Sombras",
                    "sceneTitle": "O Arco das Runas Sussurrantes",
                    "npc": "Elowen, Guardião da Floresta",
                    "score": 20,
                    "progress": 35,
                    "inventory": [],
                },
            },
        )
        self.assertEqual(resp_pista.status_code, 200)
        self.assertIn("som", resp_pista.get_json()["reply"].lower())

        # Memória da conversa anterior
        resp_memoria = self.client.post(
            "/api/chat",
            json={
                "message": "Pode explicar melhor?",
                "context": {
                    "playerName": "Lyra",
                    "territory": "Cidade dos Esquecidos",
                    "sceneTitle": "A Praça das Três Estátuas",
                    "npc": "Mira, a Bibliotecária Sombria",
                    "score": 65,
                    "progress": 75,
                    "inventory": ["Cristal Lunar"],
                },
                "chatHistory": [
                    {"role": "user", "text": "Me dê uma pista"},
                    {"role": "npc", "text": "Observe a Estrela Polar."},
                ],
            },
        )
        self.assertEqual(resp_memoria.status_code, 200)
        self.assertIn("Cidade dos Esquecidos", resp_memoria.get_json()["reply"])

        # Ação inesperada
        resp_acao = self.client.post(
            "/api/chat",
            json={
                "message": "Eu ataco o guardião!",
                "context": {
                    "playerName": "Lyra",
                    "territory": "Floresta das Sombras",
                    "sceneTitle": "As Palavras de Elowen",
                    "npc": "Elowen, Guardião da Floresta",
                    "score": 10,
                    "progress": 20,
                    "inventory": [],
                },
            },
        )
        self.assertEqual(resp_acao.status_code, 200)
        self.assertIn("barreira", resp_acao.get_json()["reply"].lower())

    def test_integridade_do_roteiro_e_finais(self):
        caminho_roteiro = os.path.join(self.base_dir, "static", "js", "story_data.js")
        with open(caminho_roteiro, "r", encoding="utf-8") as arquivo:
            conteudo = arquivo.read()

        # Garante presença das cenas-chave e dos 3 finais
        for cena_id in [
            "inicio_floresta",
            "enigma_arco",
            "entrada_cidade",
            "enigma_cidade",
            "chegada_portais",
            "final_triunfal",
            "final_guardia",
            "final_perdida",
        ]:
            self.assertIn(f"{cena_id}:", conteudo, f"Cena ausente: {cena_id}")

        # Verifica que todas as referências de proximaCena apontam para cenas existentes
        destinos = re.findall(r'proximaCena:\s*"([^"]+)"', conteudo)
        self.assertGreater(len(destinos), 0)
        for destino in destinos:
            self.assertIn(f"{destino}:", conteudo, f"Destino quebrado: {destino}")


if __name__ == "__main__":
    unittest.main()
