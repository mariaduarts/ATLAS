# Atlas (HTML + CSS + JS puro)

Sem build, sem npm. Arquivos:

- `index.html`: estrutura da página
- `styles.css`: todo o visual
- `data.js`: destinos e guias (edite aqui para mudar conteúdo, fotos e `USD_BRL`)
- `app.js`: comportamento (mapa, busca, filtros, painel, favoritos)

## Como abrir
Dê um duplo clique em `index.html` ou, para o Nominatim se comportar melhor (alguns navegadores não enviam
identificação de origem em `file://`), sirva a pasta:

    python3 -m http.server 8000   # e abra http://localhost:8000

Precisa de internet para os tiles do CartoDB, o Leaflet (cdnjs), as fontes, o Nominatim e as fotos do Unsplash.
