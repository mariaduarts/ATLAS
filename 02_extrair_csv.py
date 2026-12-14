import os
import psycopg2
import pandas as pd
from dotenv import load_dotenv

load_dotenv()

DB_CONFIG = {
    "host": os.getenv("DB_HOST", "localhost"),
    "port": os.getenv("DB_PORT", "5432"),
    "dbname": os.getenv("DB_NAME", "atlas_db"),
    "user": os.getenv("DB_USER", "postgres"),
    "password": os.getenv("DB_PASSWORD", "segredo")
}

# Cria pastas de saída para organizar o portfólio
os.makedirs("data/raw", exist_ok=True)
os.makedirs("data/processed", exist_ok=True)


def executar_pipeline_extracao():
    conn = psycopg2.connect(**DB_CONFIG)
    cur = conn.cursor()

    try:
        print("1. Criando View analítica no PostgreSQL...")
        with open("02_views_e_queries.sql", "r", encoding="utf-8") as f:
            # Executa apenas o bloco de criação da View (antes do primeiro WITH)
            sql_script = f.read().split("WITH metricas_destino")[0]
            cur.execute(sql_script)
        conn.commit()

        print("2. Extraindo tabelas e views do PostgreSQL para CSV bruto (data/raw)...")
        df_destinos = pd.read_sql("SELECT * FROM vw_resumo_destinos;", conn)
        df_interacoes = pd.read_sql("SELECT * FROM interacoes_usuarios;", conn)

        df_destinos.to_csv("data/raw/destinos_consolidado_raw.csv", index=False, encoding="utf-8-sig")
        df_interacoes.to_csv("data/raw/interacoes_usuarios_raw.csv", index=False, encoding="utf-8-sig")

        print("3. Processando e enriquecendo dados com Pandas (data/processed)...")
        # Converte data_evento e cria colunas temporais
        df_interacoes["data_evento"] = pd.to_datetime(df_interacoes["data_evento"])
        df_interacoes["ano_mes"] = df_interacoes["data_evento"].dt.to_period("M").astype(str)
        df_interacoes["dia_semana"] = df_interacoes["data_evento"].dt.day_name()

        # Agrega métricas por destino
        metricas_uso = df_interacoes.groupby("id_destino").agg(
            total_acessos=("id_interacao", "count"),
            simulacoes_orcamento=("tipo_evento", lambda x: (x == "calculo_orcamento").sum()),
            favoritados=("tipo_evento", lambda x: (x == "favoritado").sum()),
            dispositivo_principal=("dispositivo", lambda x: x.mode()[0])
        ).reset_index()

        # Cruza dados cadastrais dos destinos com as métricas de acesso
        df_analitico = pd.merge(df_destinos, metricas_uso, on="id_destino", how="left")

        # Cria métricas de negócio derivadas
        df_analitico["taxa_simulacao_pct"] = (
            (df_analitico["simulacoes_orcamento"] / df_analitico["total_acessos"]) * 100
        ).round(2)

        # Classifica faixa de preço (Conforto em USD)
        df_analitico["faixa_custo"] = pd.cut(
            df_analitico["conforto_usd"],
            bins=[0, 115, 205, 1000],
            labels=["Econômico", "Intermediário", "Alto Custo"]
        )

        # Ordena pelos destinos mais acessados
        df_analitico = df_analitico.sort_values(by="total_acessos", ascending=False)

        # Salva dataset analítico final pronto para BI (Power BI, Looker, Tableau ou Python)
        df_analitico.to_csv("data/processed/relatorio_performance_destinos.csv", index=False, encoding="utf-8-sig")

        # Gera também uma série temporal mensal para análise de tendência
        df_tendencia_mensal = df_interacoes.groupby(["ano_mes", "tipo_evento"]).size().unstack(fill_value=0).reset_index()
        df_tendencia_mensal.to_csv("data/processed/serie_temporal_eventos.csv", index=False, encoding="utf-8-sig")

        print("Pipeline concluído! Arquivos CSV gerados nas pastas 'data/raw' e 'data/processed'.")

    finally:
        cur.close()
        conn.close()


if __name__ == "__main__":
    executar_pipeline_extracao()