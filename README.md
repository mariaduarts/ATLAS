# 🌍 Atlas — Engenharia de Dados, PostgreSQL & Pipeline ETL

Projeto completo de Engenharia de Dados construído a partir de uma aplicação web interativa de guia turístico. A solução transforma dados semi-estruturados (`data.js` / JSON) em um **banco de dados relacional normalizado (3FN) no PostgreSQL**, simula eventos de navegação em escala e executa um **pipeline ETL em Python** para geração de datasets analíticos prontos para Business Intelligence.

## 🏗️ Arquitetura do Projeto

```text
[ data.js (JSON) ] 
       │
       ▼ (01_migrar_js_pg.py)
[ PostgreSQL (atlas_db - 3FN) ] ◄── Simulação de 10.000 eventos (Faker)
       │
       ▼ (02_extrair_csv.py + Views SQL)
[ Camada Raw (data/raw/*.csv) ]
       │
       ▼ (Transformação e Métricas com Pandas)
[ Camada Processed (data/processed/*.csv) ]
```

## 🗄️ Modelagem Relacional (`01_ddl_tabelas.sql`)
* **Normalização (3FN):** Separação de tabelas de domínio (`regioes`, `paises`, `categorias`, `estilos`) e tabela associativa N:N (`destino_estilos`).
* **Integridade de Dados:** Chaves primárias, estrangeiras, restrições `CHECK` (validação de coordenadas geográficas, avaliações e hierarquia de orçamentos `mochilão <= conforto <= luxo`) e índices estratégicos.
* **Tabela de Fatos:** `interacoes_usuarios` registrando o funil de navegação (`visualizacao_mapa`, `abertura_guia`, `calculo_orcamento`, `favoritado`).

## 📊 Consultas Analíticas & ETL
* **SQL Avançado (`02_views_e_queries.sql`):** Views consolidadas, *CTEs* e *Window Functions* (`DENSE_RANK`) para ranking regional e taxa de conversão de orçamento.
* **Pipeline Python (`02_extrair_csv.py`):** Extração automatizada do PostgreSQL para camada `raw` e enriquecimento com `Pandas` na camada `processed` (classificação de faixa de custo, métricas de engajamento e séries temporais).

## 📁 Estrutura do Repositório
* `01_ddl_tabelas.sql` — DDL completo das tabelas, constraints e índices no PostgreSQL.
* `01_migrar_js_pg.py` — Script de ingestão do `data.js`, normalização e carga simulada de 10k eventos.
* `02_views_e_queries.sql` — Views analíticas e consultas avançadas em SQL.
* `02_extrair_csv.py` — Extração para CSV e tratamento analítico com Pandas.
* `data/` — Datasets gerados nas camadas `raw` e `processed`.
* `index.html`, `app.js`, `styles.css`, `data.js` — Interface web interativa do guia turístico.

## 🚀 Como Executar o Pipeline

1. **Instale as dependências:**
   ```bash
   pip install -r requirements.txt
   ```
2. **Configure as variáveis de ambiente:**
   Renomeie `.env.example` para `.env` e preencha suas credenciais do PostgreSQL (crie previamente o banco `atlas_db`).
3. **Crie as tabelas, migre os dados e gere os eventos simulados:**
   ```bash
   python 01_migrar_js_pg.py
   ```
4. **Execute a extração para CSV e o processamento analítico:**
   ```bash
   python 02_extrair_csv.py
   ```
