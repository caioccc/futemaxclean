# FuteMAX Clean

Aplicação web limpa, moderna e responsiva para listar os jogos do dia do [FuteMAX](https://futemax.cologne/) e assisti-los diretamente, livre de popups, redirecionamentos e anúncios.

---

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16 (Pages Router) |
| Linguagem | TypeScript |
| UI | Mantine UI v9 |
| Scraping | Cheerio + Axios |
| Ícones | Tabler Icons |
| Container | Docker |

---

## Arquitetura

```
┌─────────────┐    ┌──────────────────┐    ┌───────────────────┐
│  Navegador   │───▶│  Next.js Server  │───▶│  futemax.cologne  │
│  (React)     │◀───│  (API Routes)    │◀───│  (HTML)           │
└─────────────┘    └──────────────────┘    └───────────────────┘
                          │
                    ┌─────┴─────┐
                    │ scraper.ts│
                    │ (Cheerio) │
                    └───────────┘
```

### Fluxo

1. O front-end em React faz requisições para as **API Routes** internas do Next.js.
2. As API Routes chamam o **scraper**, que faz fetch do HTML do FuteMAX e extrai os dados com **Cheerio**.
3. Os dados são retornados como JSON para o front-end, que renderiza os cards e o player.

---

## Rotas

| Rota | Descrição |
|---|---|
| `/` | Home — grid com os jogos do dia |
| `/jogo?url=...` | Página do jogo com player |
| `GET /api/matches` | JSON com lista de jogos |
| `GET /api/match-details?url=...` | JSON com título e opções de stream |

---

## Scraper

O scraper está em [`src/lib/scraper.ts`](src/lib/scraper.ts) e possui duas funções principais:

### `getTodayMatches()`

- Faz fetch da página inicial do FuteMAX.
- Extrai links com imagens (título, slug, thumbnail).
- Fallback: busca textos no padrão `"time A x time B"` em `div`, `section`, `article`.

### `getMatchDetails(matchUrl)`

- Faz fetch da página do jogo.
- Extrai o título (`<h1>`).
- Extrai as opções de stream do seletor `.btn-player .btn-style.btn[data-src]`.
- Fallback: busca o iframe dentro de `#tela`.

---

## Desenvolvimento

### Pré-requisitos

- Node.js 20+
- npm

### Instalar dependências

```bash
npm install
```

### Rodar em desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

### Build de produção

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## Variáveis de Ambiente

| Variável | Obrigatório | Padrão | Descrição |
|---|---|---|---|
| `FUTEMAX_BASE_URL` | Não | `https://futemax.cologne` | URL base do site de origem dos jogos |

Crie um arquivo `.env` na raiz do projeto (ou copie de `.env.example`):

```bash
cp .env.example .env
```

---

## Docker

### Build da imagem

```bash
docker build -t futemax-clean .
```

### Executar container

```bash
docker run -p 3000:3000 futemax-clean
```

### Docker Compose

```bash
docker compose up -d
```

Acesse [http://localhost:3000](http://localhost:3000).

### Parar

```bash
docker compose down
```

---

## Deploy

### Fly.io

```bash
fly launch --image futemax-clean
fly deploy
```

### Railway

Conecte o repositório GitHub e a plataforma detecta automaticamente o Dockerfile.

### VPS

```bash
docker build -t futemax-clean .
docker save futemax-clean | ssh usuario@vps 'docker load'
ssh usuario@vps 'docker run -d -p 3000:3000 futemax-clean'
```

---

## Estrutura de arquivos

```
src/
├── components/
│   └── StreamPlayer.tsx    # Player com opções de stream e iframe
├── lib/
│   └── scraper.ts          # Serviço de scraping (Cheerio + Axios)
└── pages/
    ├── api/
    │   ├── matches.ts       # GET /api/matches
    │   └── match-details.ts # GET /api/match-details
    ├── _app.tsx             # Custom App com MantineProvider
    ├── _document.tsx        # Custom Document HTML
    ├── index.tsx            # Home — grid de jogos
    └── jogo.tsx             # Página do jogo com player
```
