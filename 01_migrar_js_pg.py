import os
import re
import json
import random
from datetime import datetime, timedelta
import psycopg2
from psycopg2.extras import execute_values
from faker import Faker
from dotenv import load_dotenv

# Carrega variáveis do arquivo .env (ou usa os valores padrão abaixo)
load_dotenv()

DB_CONFIG = {
    "host": os.getenv("DB_HOST", "localhost"),
    "port": os.getenv("DB_PORT", "5432"),
    "dbname": os.getenv("DB_NAME", "atlas_db"),
    "user": os.getenv("DB_USER", "postgres"),
    "password": os.getenv("DB_PASSWORD", "segredo")
}

CAMINHO_DATA_JS = "data.js"

def carregar_dados_do_js(caminho_arquivo: str) -> dict:
    """Lê o arquivo data.js, remove o comentário e 'window.ATLAS =' e converte para dict."""
    with open(caminho_arquivo, "r", encoding="utf-8") as f:
        conteudo = f.read()

    # Remove o trecho inicial até a primeira abertura de chaves '{'
    match = re.search(r"window\.ATLAS\s*=\s*(\{.*\})\s*;?\s*$", conteudo, re.DOTALL)
    if not match:
        raise ValueError("Não foi possível localizar o objeto 'window.ATLAS' no arquivo data.js.")

    json_str = match.group(1)
    return json.loads(json_str)


def popular_banco(dados: dict):
    conn = psycopg2.connect(**DB_CONFIG)
    cur = conn.cursor()

    print("0. Criando tabelas a partir do 01_ddl_tabelas.sql...")
    with open("01_ddl_tabelas.sql", "r", encoding="utf-8") as sql_file:
            cur.execute(sql_file.read())


    try:
        print("1. Inserindo configuração de câmbio e tabelas de domínio...")
        cur.execute("""
            INSERT INTO configuracoes_cambio (moeda_origem, moeda_destino, taxa_conversao)
            VALUES (%s, %s, %s)
            ON CONFLICT (moeda_origem, moeda_destino) DO UPDATE SET taxa_conversao = EXCLUDED.taxa_conversao;
        """, ("USD", "BRL", dados["USD_BRL"]))

        # Regiões
        for regiao in dados["regions"]:
            cur.execute("""
                INSERT INTO regioes (id_regiao, nome) VALUES (%s, %s)
                ON CONFLICT (id_regiao) DO NOTHING;
            """, (regiao["id"], regiao["label"]))

        # Categorias
        for cat_id, cat_label in dados["categoryLabel"].items():
            cur.execute("""
                INSERT INTO categorias (id_categoria, nome) VALUES (%s, %s)
                ON CONFLICT (id_categoria) DO NOTHING;
            """, (cat_id, cat_label))

        # Estilos
        for estilo in dados["styles"]:
            cur.execute("""
                INSERT INTO estilos (id_estilo, nome) VALUES (%s, %s)
                ON CONFLICT (id_estilo) DO NOTHING;
            """, (estilo["id"], estilo["label"]))

        print("2. Inserindo países e destinos...")
        for dest in dados["destinations"]:
            # Insere o país (ou recupera o id_pais se já existir)
            cur.execute("""
                INSERT INTO paises (nome, continente, id_regiao)
                VALUES (%s, %s, %s)
                ON CONFLICT (nome) DO UPDATE SET continente = EXCLUDED.continente
                RETURNING id_pais;
            """, (dest["country"], dest["continent"], dest["region"]))
            id_pais = cur.fetchone()[0]

            # Insere o destino
            cur.execute("""
                INSERT INTO destinos (id_destino, nome, id_pais, id_categoria, latitude, longitude, tagline)
                VALUES (%s, %s, %s, %s, %s, %s, %s)
                ON CONFLICT (id_destino) DO NOTHING;
            """, (
                dest["id"],
                dest["name"],
                id_pais,
                dest["category"],
                dest["lat"],
                dest["lng"],
                dest["tagline"]
            ))

            # Relacionamento N:N (destino_estilos)
            for estilo_id in dest["styles"]:
                cur.execute("""
                    INSERT INTO destino_estilos (id_destino, id_estilo)
                    VALUES (%s, %s)
                    ON CONFLICT DO NOTHING;
                """, (dest["id"], estilo_id))

        print("3. Inserindo guias, dicas práticas, orçamentos, atrações e gastronomia...")
        for dest_id, guia in dados["guides"].items():
            cur.execute("""
                INSERT INTO guias (id_destino, foto_id, avaliacao, descricao, melhor_epoca, moeda_local, idioma, fuso_horario)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                ON CONFLICT (id_destino) DO NOTHING;
            """, (
                dest_id,
                guia["photo"],
                guia["rating"],
                guia["description"],
                guia["bestTime"],
                guia["currency"],
                guia["language"],
                guia["timezone"]
            ))

            tips = guia["tips"]
            cur.execute("""
                INSERT INTO dicas_praticas (id_destino, tomada_voltagem, transporte, seguranca)
                VALUES (%s, %s, %s, %s)
                ON CONFLICT (id_destino) DO NOTHING;
            """, (dest_id, tips["plug"], tips["transit"], tips["safety"]))

            budget = guia["budget"]
            cur.execute("""
                INSERT INTO orcamentos (id_destino, mochilao_usd, conforto_usd, luxo_usd)
                VALUES (%s, %s, %s, %s)
                ON CONFLICT (id_destino) DO NOTHING;
            """, (dest_id, budget["backpacker"], budget["comfort"], budget["luxury"]))

            for atracao in guia["attractions"]:
                cur.execute("""
                    INSERT INTO atracoes (id_destino, nome, tipo, tempo_estimado, dica)
                    VALUES (%s, %s, %s, %s, %s);
                """, (dest_id, atracao["name"], atracao["type"], atracao["time"], atracao["tip"]))

            for prato in guia["food"]:
                cur.execute("""
                    INSERT INTO gastronomia (id_destino, nome, descricao)
                    VALUES (%s, %s, %s);
                """, (dest_id, prato["name"], prato["desc"]))

        print("4. Gerando 10.000 registros simulados na tabela 'interacoes_usuarios'...")
        fake = Faker("pt_BR")
        destinos_ids = [d["id"] for d in dados["destinations"]]
        # Pesos diferentes para simular destinos mais populares que outros
        pesos_destinos = [random.randint(5, 30) for _ in destinos_ids]

        eventos = ["visualizacao_mapa", "abertura_guia", "calculo_orcamento", "favoritado"]
        pesos_eventos = [50, 30, 15, 5]  # Funil realista: mais visualizações, menos favoritados

        perfis = ["backpacker", "comfort", "luxury"]
        dispositivos = ["Mobile", "Desktop", "Tablet"]
        pesos_disp = [62, 33, 5]

        paises_usuarios = ["Brasil", "Brasil", "Brasil", "Portugal", "Estados Unidos", "Argentina", "Espanha", "Chile"]

        registros_simulados = []
        agora = datetime.now()

        for _ in range(10000):
            dest_escolhido = random.choices(destinos_ids, weights=pesos_destinos, k=1)[0]
            evento_escolhido = random.choices(eventos, weights=pesos_eventos, k=1)[0]
            perfil = random.choice(perfis) if evento_escolhido == "calculo_orcamento" else None
            pais_origem = random.choice(paises_usuarios)
            dispositivo = random.choices(dispositivos, weights=pesos_disp, k=1)[0]

            # Data aleatória nos últimos 365 dias
            dias_atras = random.randint(0, 365)
            segundos_atras = random.randint(0, 86400)
            data_evento = agora - timedelta(days=dias_atras, seconds=segundos_atras)

            registros_simulados.append((
                dest_escolhido,
                evento_escolhido,
                perfil,
                pais_origem,
                dispositivo,
                data_evento
            ))

        execute_values(cur, """
            INSERT INTO interacoes_usuarios
            (id_destino, tipo_evento, perfil_orcamento, pais_origem_usuario, dispositivo, data_evento)
            VALUES %s;
        """, registros_simulados)

        conn.commit()
        print("Migração e carga simulada concluídas com sucesso!")

    except Exception as e:
        conn.rollback()
        print(f"Erro durante a execução: {e}")
        raise
    finally:
        cur.close()
        conn.close()


if __name__ == "__main__":
    dados_atlas = carregar_dados_do_js(CAMINHO_DATA_JS)
    popular_banco(dados_atlas)