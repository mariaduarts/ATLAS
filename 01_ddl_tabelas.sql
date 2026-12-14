-- ============================================================================
-- PROJETO ATLAS - MODELAGEM RELACIONAL (POSTGRESQL)
-- ============================================================================

-- Limpeza opcional para reexecução
DROP TABLE IF EXISTS interacoes_usuarios CASCADE;
DROP TABLE IF EXISTS gastronomia CASCADE;
DROP TABLE IF EXISTS atracoes CASCADE;
DROP TABLE IF EXISTS orcamentos CASCADE;
DROP TABLE IF EXISTS dicas_praticas CASCADE;
DROP TABLE IF EXISTS guias CASCADE;
DROP TABLE IF EXISTS destino_estilos CASCADE;
DROP TABLE IF EXISTS destinos CASCADE;
DROP TABLE IF EXISTS paises CASCADE;
DROP TABLE IF EXISTS estilos CASCADE;
DROP TABLE IF EXISTS categorias CASCADE;
DROP TABLE IF EXISTS regioes CASCADE;
DROP TABLE IF EXISTS configuracoes_cambio CASCADE;

-- 1. Tabela de Câmbio (baseada no USD_BRL do data.js)
CREATE TABLE configuracoes_cambio (
    moeda_origem CHAR(3) NOT NULL,
    moeda_destino CHAR(3) NOT NULL,
    taxa_conversao NUMERIC(10, 4) NOT NULL CHECK (taxa_conversao > 0),
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (moeda_origem, moeda_destino)
);

-- 2. Tabelas de Domínio (Lookup)
CREATE TABLE regioes (
    id_regiao VARCHAR(30) PRIMARY KEY,
    nome VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE categorias (
    id_categoria VARCHAR(30) PRIMARY KEY,
    nome VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE estilos (
    id_estilo VARCHAR(30) PRIMARY KEY,
    nome VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE paises (
    id_pais SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL UNIQUE,
    continente VARCHAR(60) NOT NULL,
    id_regiao VARCHAR(30) NOT NULL REFERENCES regioes(id_regiao) ON UPDATE CASCADE
);

-- 3. Tabela Central de Destinos
CREATE TABLE destinos (
    id_destino VARCHAR(50) PRIMARY KEY, -- Ex: 'rio', 'machu-picchu'
    nome VARCHAR(100) NOT NULL,
    id_pais INT NOT NULL REFERENCES paises(id_pais) ON DELETE RESTRICT,
    id_categoria VARCHAR(30) NOT NULL REFERENCES categorias(id_categoria) ON UPDATE CASCADE,
    latitude NUMERIC(9, 6) NOT NULL CHECK (latitude BETWEEN -90 AND 90),
    longitude NUMERIC(9, 6) NOT NULL CHECK (longitude BETWEEN -180 AND 180),
    tagline VARCHAR(255) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Relacionamento N:N (Um destino pode ter vários estilos: natureza, praia, etc.)
CREATE TABLE destino_estilos (
    id_destino VARCHAR(50) NOT NULL REFERENCES destinos(id_destino) ON DELETE CASCADE,
    id_estilo VARCHAR(30) NOT NULL REFERENCES estilos(id_estilo) ON DELETE CASCADE,
    PRIMARY KEY (id_destino, id_estilo)
);

-- 5. Detalhes do Guia (Relação 1:1 com Destinos)
CREATE TABLE guias (
    id_destino VARCHAR(50) PRIMARY KEY REFERENCES destinos(id_destino) ON DELETE CASCADE,
    foto_id VARCHAR(100),
    avaliacao NUMERIC(2, 1) NOT NULL CHECK (avaliacao BETWEEN 0 AND 5),
    descricao TEXT NOT NULL,
    melhor_epoca VARCHAR(120) NOT NULL,
    moeda_local VARCHAR(60) NOT NULL,
    idioma VARCHAR(100) NOT NULL,
    fuso_horario VARCHAR(60) NOT NULL
);

-- 6. Dicas Práticas (Relação 1:1 com Guias)
CREATE TABLE dicas_praticas (
    id_destino VARCHAR(50) PRIMARY KEY REFERENCES guias(id_destino) ON DELETE CASCADE,
    tomada_voltagem TEXT NOT NULL,
    transporte TEXT NOT NULL,
    seguranca TEXT NOT NULL
);

-- 7. Orçamento Diário Estimado em USD (Relação 1:1 com Guias)
CREATE TABLE orcamentos (
    id_destino VARCHAR(50) PRIMARY KEY REFERENCES guias(id_destino) ON DELETE CASCADE,
    mochilao_usd NUMERIC(10, 2) NOT NULL CHECK (mochilao_usd >= 0),
    conforto_usd NUMERIC(10, 2) NOT NULL CHECK (conforto_usd >= 0),
    luxo_usd NUMERIC(10, 2) NOT NULL CHECK (luxo_usd >= 0),
    CONSTRAINT chk_hierarquia_orcamento CHECK (mochilao_usd <= conforto_usd AND conforto_usd <= luxo_usd)
);

-- 8. Atrações Turísticas (Relação 1:N com Guias)
CREATE TABLE atracoes (
    id_atracao SERIAL PRIMARY KEY,
    id_destino VARCHAR(50) NOT NULL REFERENCES guias(id_destino) ON DELETE CASCADE,
    nome VARCHAR(120) NOT NULL,
    tipo VARCHAR(50) NOT NULL, -- Ex: 'História', 'Natureza', 'Cultura'
    tempo_estimado VARCHAR(40) NOT NULL,
    dica TEXT NOT NULL
);

-- 9. Gastronomia Típica (Relação 1:N com Guias)
CREATE TABLE gastronomia (
    id_prato SERIAL PRIMARY KEY,
    id_destino VARCHAR(50) NOT NULL REFERENCES guias(id_destino) ON DELETE CASCADE,
    nome VARCHAR(120) NOT NULL,
    descricao TEXT NOT NULL
);

-- 10. Tabela de Fatos Simulada (Para análises de volume, ETL e métricas de portfólio)
CREATE TABLE interacoes_usuarios (
    id_interacao BIGSERIAL PRIMARY KEY,
    id_destino VARCHAR(50) NOT NULL REFERENCES destinos(id_destino) ON DELETE CASCADE,
    tipo_evento VARCHAR(30) NOT NULL CHECK (tipo_evento IN ('visualizacao_mapa', 'abertura_guia', 'calculo_orcamento', 'favoritado')),
    perfil_orcamento VARCHAR(20) CHECK (perfil_orcamento IN ('backpacker', 'comfort', 'luxury', NULL)),
    pais_origem_usuario VARCHAR(60) NOT NULL,
    dispositivo VARCHAR(20) NOT NULL CHECK (dispositivo IN ('Desktop', 'Mobile', 'Tablet')),
    data_evento TIMESTAMP NOT NULL
);

-- ============================================================================
-- ÍNDICES DE PERFORMANCE (Otimização de JOINs e filtros analíticos)
-- ============================================================================
CREATE INDEX idx_destinos_pais ON destinos(id_pais);
CREATE INDEX idx_destinos_categoria ON destinos(id_categoria);
CREATE INDEX idx_atracoes_destino ON atracoes(id_destino);
CREATE INDEX idx_gastronomia_destino ON gastronomia(id_destino);
CREATE INDEX idx_interacoes_destino_data ON interacoes_usuarios(id_destino, data_evento);
CREATE INDEX idx_interacoes_tipo_evento ON interacoes_usuarios(tipo_evento);