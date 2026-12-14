-- ============================================================================
-- PROJETO ATLAS - VIEWS E CONSULTAS ANALÍTICAS (POSTGRESQL)
-- ============================================================================

-- 1. VIEW CONSOLIDADA DE DESTINOS (Facilita a extração para BI/CSV)
CREATE OR REPLACE VIEW vw_resumo_destinos AS
SELECT 
    d.id_destino,
    d.nome AS destino,
    p.nome AS pais,
    p.continente,
    r.nome AS regiao,
    c.nome AS categoria,
    g.avaliacao,
    g.melhor_epoca,
    o.mochilao_usd,
    o.conforto_usd,
    o.luxo_usd,
    ROUND(o.conforto_usd * cc.taxa_conversao, 2) AS conforto_brl,
    COUNT(DISTINCT a.id_atracao) AS total_atracoes,
    COUNT(DISTINCT ga.id_prato) AS total_pratos_tipicos
FROM destinos d
JOIN paises p ON d.id_pais = p.id_pais
JOIN regioes r ON p.id_regiao = r.id_regiao
JOIN categorias c ON d.id_categoria = c.id_categoria
JOIN guias g ON d.id_destino = g.id_destino
JOIN orcamentos o ON d.id_destino = o.id_destino
CROSS JOIN configuracoes_cambio cc
LEFT JOIN atracoes a ON d.id_destino = a.id_destino
LEFT JOIN gastronomia ga ON d.id_destino = ga.id_destino
WHERE cc.moeda_origem = 'USD' AND cc.moeda_destino = 'BRL'
GROUP BY 
    d.id_destino, d.nome, p.nome, p.continente, r.nome, c.nome,
    g.avaliacao, g.melhor_epoca, o.mochilao_usd, o.conforto_usd, o.luxo_usd, cc.taxa_conversao;

-- 2. CONSULTA ANALÍTICA: RANKING DE POPULARIDADE POR REGIÃO (Window Function)
WITH metricas_destino AS (
    SELECT 
        r.nome AS regiao,
        d.nome AS destino,
        p.nome AS pais,
        COUNT(i.id_interacao) AS total_interacoes,
        COUNT(CASE WHEN i.tipo_evento = 'calculo_orcamento' THEN 1 END) AS simulacoes_orcamento,
        COUNT(CASE WHEN i.tipo_evento = 'favoritado' THEN 1 END) AS vezes_favoritado
    FROM destinos d
    JOIN paises p ON d.id_pais = p.id_pais
    JOIN regioes r ON p.id_regiao = r.id_regiao
    LEFT JOIN interacoes_usuarios i ON d.id_destino = i.id_destino
    GROUP BY r.nome, d.nome, p.nome
)
SELECT 
    regiao,
    destino,
    pais,
    total_interacoes,
    simulacoes_orcamento,
    ROUND((simulacoes_orcamento::NUMERIC / NULLIF(total_interacoes, 0)) * 100, 2) AS taxa_conversao_orcamento_pct,
    DENSE_RANK() OVER (PARTITION BY regiao ORDER BY total_interacoes DESC) AS ranking_na_regiao
FROM metricas_destino
ORDER BY regiao, ranking_na_regiao;