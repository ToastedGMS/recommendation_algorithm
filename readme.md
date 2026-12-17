# Recommendation Algorithm

[English](#english) | [Português](#português)

---

## English

A content-based music recommendation algorithm built from scratch with TypeScript and an interactive vanilla HTML/JS demo. It models user preferences as a 10-dimensional audio feature vector and ranks 500 tracks in real time using cosine similarity.

- **Live Demo:** https://toastedgms.github.io/recommendation_algorithm/
- **Deep Dive:** Read the full story, math fixes, and limitations in [Building a Basic Music Recommendation Algorithm (From Scratch)](https://gabrielsiqueira.dev/blog/en/recommendation-algorithm/).

### How It Works

1. **Normalized Audio Features (`types.ts` & `data.json`)**: A curated catalog of 500 popular tracks (25 songs across 20 mainstream genres), each scored from `0.0` to `1.0` across 10 Spotify audio metrics: `danceability`, `energy`, `valence`, `acousticness`, `instrumentalness`, `speechiness`, `liveness`, `tempo`, `loudness`, and `mode`.
2. **Mean-Centered Asymmetric Taste Updates (`rate.ts`)**: A user starts with a neutral taste vector (`0` across all features). Before updating or comparing, each song feature is mean-centered around `0.0` (`feature - 0.5`, shifting the scale to `[-0.5, +0.5]`). Liking (`+`) adds `1.0x` of the song's centered features, while disliking (`-`) subtracts `0.25x` so casual rejections don't overwhelm positive preferences.
3. **Similarity Scoring (`compare.ts`)**: Computes the cosine similarity between the user's taste vector and each unrated song's centered feature vector (returning `0` if either vector has zero magnitude).
4. **Live Ranking & UI (`engine.ts`, `app.ts`, `index.html`)**: Filters out already-rated tracks, ranks the remaining catalog in real time, and displays live feature bars alongside a collapsible rating history log.

### Project Structure

- `data.json` — Normalized 500-song catalog across 20 genres.
- `types.ts` — TypeScript interfaces (`AudioFeatures`, `User`, `Song`).
- `rate.ts` — `updateTaste` function applying mean-centered asymmetric feedback (`+1.0` / `-0.25`).
- `compare.ts` — `compare` function implementing cosine similarity.
- `engine.ts` — Core recommendation and rating orchestration helpers.
- `app.ts` & `index.html` — Interactive browser demo with live progress bars, rating history dropdown, and English/Portuguese UI.
- `main.ts` — Minimal CLI entry point demonstrating ratings and recommendations.
- `blog-post.md` — Technical write-up covering the math, edge-case bugs, and model limitations.

### Running the Interactive Demo Locally

First, install dependencies and compile the TypeScript files to `dist/`:

```bash
    npm install
    npm run build
```

Because `index.html` loads `data.json` and the compiled modules in `dist/` via ES module imports and `fetch`, serve the directory with a local static web server (instead of opening `index.html` via `file://`):

```bash
    python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

### Research Sources

- https://www.scientificamerican.com/article/how-recommendation-algorithms-work-and-why-they-may-miss-the-mark/
- https://www.tigergraph.com/glossary/recommendation-algorithms/

---

## Português

Um algoritmo de recomendação musical baseado em conteúdo, construído do zero com TypeScript e uma demonstração interativa em HTML/JS puro. Ele modela as preferências do usuário como um vetor de 10 características de áudio e ordena 500 músicas em tempo real usando similaridade de cosseno.

- **Demonstração ao Vivo:** https://toastedgms.github.io/recommendation_algorithm/
- **Artigo Completo:** Leia a história, as correções matemáticas e as limitações do modelo em [Construindo um Algoritmo Básico de Recomendação Musical (do Zero)](https://gabrielsiqueira.dev/blog/pt/recommendation-algorithm/).

### Como Funciona

1. **Características de Áudio Normalizadas (`types.ts` e `data.json`)**: Um catálogo curado de 500 músicas populares (25 faixas em 20 gêneros principais), cada uma pontuada de `0.0` a `1.0` em 10 métricas de áudio do Spotify: `danceability`, `energy`, `valence`, `acousticness`, `instrumentalness`, `speechiness`, `liveness`, `tempo`, `loudness` e `mode`.
2. **Atualização de Gosto Assimétrica e Centralizada na Média (`rate.ts`)**: O usuário começa com um vetor de gosto neutro (`0` em todas as características). Antes de atualizar ou comparar, cada característica é centralizada em `0.0` (`feature - 0.5`, deslocando a escala para `[-0.5, +0.5]`). Curtir (`+`) soma `1.0x` das características centralizadas da música, enquanto não curtir (`-`) subtrai `0.25x` para evitar que rejeições casuais apaguem as preferências positivas.
3. **Pontuação de Similaridade (`compare.ts`)**: Calcula a similaridade de cosseno entre o vetor de gosto do usuário e o vetor centralizado de cada música ainda não avaliada (retornando `0` se algum dos vetores tiver magnitude zero).
4. **Ranqueamento e Interface ao Vivo (`engine.ts`, `app.ts`, `index.html`)**: Filtra as músicas já avaliadas, ordena o catálogo restante em tempo real e exibe barras de progresso ao vivo junto com um histórico recolhível de avaliações.

### Estrutura do Projeto

- `data.json` — Catálogo normalizado de 500 músicas em 20 gêneros.
- `types.ts` — Interfaces TypeScript (`AudioFeatures`, `User`, `Song`).
- `rate.ts` — Função `updateTaste` aplicando feedback assimétrico centralizado na média (`+1.0` / `-0.25`).
- `compare.ts` — Função `compare` implementando a similaridade de cosseno.
- `engine.ts` — Funções principais de orquestração de avaliações e recomendações.
- `app.ts` e `index.html` — Demonstração interativa no navegador com barras ao vivo, histórico de avaliações e interface em Inglês/Português.
- `main.ts` — Ponto de entrada simples em linha de comando demonstrando avaliações e recomendações.
- `blog-post.md` — Artigo técnico detalhando a matemática, os bugs encontrados e as limitações do modelo.

### Executando a Demonstração Interativa Localmente

Primeiro, instale as dependências e compile os arquivos TypeScript para `dist/`:

```bash
    npm install
    npm run build
```

Como o `index.html` carrega o `data.json` e os módulos compilados em `dist/` via módulos ES e `fetch`, sirva a pasta com um servidor web estático local (em vez de abrir o arquivo diretamente via `file://`):

```bash
    python3 -m http.server 8000
```

Depois, abra `http://localhost:8000` no seu navegador.

### Fontes de Pesquisa

- https://www.scientificamerican.com/article/how-recommendation-algorithms-work-and-why-they-may-miss-the-mark/
- https://www.tigergraph.com/glossary/recommendation-algorithms/

```

```
