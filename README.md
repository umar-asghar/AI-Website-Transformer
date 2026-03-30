# AI Full Website Transformer

Production-shaped MVP for transforming an existing website URL into:

- crawled page content
- AI redesign analysis
- generated multi-page structure
- live redesign previews
- exportable starter code
- file-backed saved projects and leads

## Stack

- Next.js App Router
- Tailwind CSS
- Framer Motion
- Next.js API routes
- OpenAI API with structured outputs
- Cheerio for HTML parsing

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Add environment variables:

```bash
cp .env.example .env.local
```

3. Start the app:

```bash
npm run dev
```

## Environment

- `OPENAI_API_KEY`: required for live AI generation
- `OPENAI_MODEL`: optional, defaults to `gpt-4.1-mini`

If `OPENAI_API_KEY` is missing, the app falls back to deterministic sample generation so the UI remains demoable.

## Local Persistence

This MVP now stores data on disk with zero external setup:

- `data/projects.json`: saved transformations
- `data/leads.json`: captured lead submissions

That makes previews shareable and refresh-safe on the same deployed instance.

## Data Flow

1. User submits a URL on `/`
2. `POST /api/transform` crawls up to 3 pages
3. The crawler normalizes content into title, headings, paragraphs, and images
4. OpenAI generates:
   - analysis
   - sitemap
   - page JSON
5. The transform is saved to `data/projects.json`
6. The frontend renders previews from the saved structured result
7. The export panel packages generated files into a zip

## Core Files

- `app/api/transform/route.ts`: crawl and generation pipeline
- `lib/crawler.ts`: internal link discovery and page crawling
- `lib/parser.ts`: content normalization
- `lib/ai.ts`: structured OpenAI prompts
- `components/home-client.tsx`: landing page and process screen
- `components/results-dashboard.tsx`: preview, comparison, improvements, export, lead form
