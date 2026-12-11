# Recommendation Algorithm

[English](#english) | [Português](#português)

---

## English

A content-based music recommendation algorithm built with TypeScript and an interactive vanilla HTML/JS demo. It models user preferences as a 7-dimensional audio feature vector and ranks songs using cosine similarity.

> Looking for the story and concepts behind this project? Check out [blog-post.md](./blog-post.md).

### How It Works

1. **Audio Features (`types.ts`)**: Each song in `data.json` has weighted values from `0.0` to `1.0` across seven features: `rock`, `electronic`, `acoustic`, `energy`, `valence`, `danceability`, and `90s`.
2. **Taste Updates (`rate.ts`)**: A user starts with a neutral taste vector (`0` for all features). Liking (`+`) a song adds its features to the user's taste vector; disliking (`-`) subtracts them.
3. **Similarity Scoring (`compare.ts`)**: Computes the cosine similarity between the user's taste vector and each unrated song's feature vector (returning `0` if either vector has zero magnitude).
4. **Ranking (`main.ts` & `index.html`)**: Filters out already-rated songs, scores the remaining catalog, and sorts from highest to lowest similarity.

### Project Structure

- `data.json` — Seed catalog of songs with weighted audio features.
- `types.ts` — TypeScript interfaces (`AudioFeatures`, `User`, `Song`).
- `rate.ts` — `updateTaste` function to update a user's taste vector on like/dislike.
- `compare.ts` — `compare` function implementing cosine similarity.
- `main.ts` — Minimal CLI entry point demonstrating ratings and recommendations.
- `index.html` — Interactive browser demo with live taste vector visualization and English/Portuguese UI.
- `blog-post.md` — Draft notes and narrative write-up about how the algorithm works.

### Running the Interactive Demo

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

Um algoritmo de recomendação musical baseado em conteúdo, construído com TypeScript e uma demonstração interativa em HTML/JS puro. Ele modela as preferências do usuário como um vetor de 7 características de áudio e ordena as músicas usando similaridade de cosseno.

> Quer ler a história e os conceitos por trás deste projeto? Veja [blog-post.md](./blog-post.md).

### Como Funciona

1. **Características de Áudio (`types.ts`)**: Cada música em `data.json` possui valores ponderados de `0.0` a `1.0` em sete categorias: `rock`, `electronic`, `acoustic`, `energy`, `valence`, `danceability` e `90s`.
2. **Atualização de Gosto (`rate.ts`)**: O usuário começa com um vetor de gosto neutro (`0` em todas as características). Curtir (`+`) uma música soma suas características ao vetor do usuário; não curtir (`-`) subtrai.
3. **Pontuação de Similaridade (`compare.ts`)**: Calcula a similaridade de cosseno entre o vetor de gosto do usuário e o vetor de cada música ainda não avaliada (retornando `0` se algum dos vetores tiver magnitude zero).
4. **Ranqueamento (`main.ts` e `index.html`)**: Filtra as músicas já avaliadas, calcula a pontuação do catálogo restante e ordena da maior para a menor similaridade.

### Estrutura do Projeto

- `data.json` — Catálogo inicial de músicas com características de áudio ponderadas.
- `types.ts` — Interfaces TypeScript (`AudioFeatures`, `User`, `Song`).
- `rate.ts` — Função `updateTaste` para atualizar o vetor de gosto ao curtir/não curtir.
- `compare.ts` — Função `compare` implementando a similaridade de cosseno.
- `main.ts` — Ponto de entrada simples em linha de comando demonstrando avaliações e recomendações.
- `index.html` — Demonstração interativa no navegador com visualização do vetor de gosto ao vivo e interface em Inglês/Português.
- `blog-post.md` — Rascunho e texto explicativo sobre como o algoritmo funciona.

### Executando a Demonstração Interativa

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
