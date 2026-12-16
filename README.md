# AI Universe

A Cloudflare Workers AI chat starter powered by Llama 3.1 8B Instruct.

## Features

- **AI Chat** – Real-time chat using Cloudflare Workers AI (`@cf/meta/llama-3.1-8b-instruct`)
- **Dark Futuristic UI** – Responsive, polished chat interface
- **Web Search** – *Coming Soon*
- **Image Studio** – *Coming Soon*

## Project Structure

```
ai-universe/
├── public/
│   └── index.html      # Chat UI
├── worker.js           # Cloudflare Worker fetch handler
├── wrangler.toml       # Workers configuration
└── README.md
```

## Deployment to Cloudflare Workers

### Prerequisites

1. A [Cloudflare account](https://dash.cloudflare.com/sign-up)
2. [Node.js 18+](https://nodejs.org/) installed locally
3. [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/) installed

### Step 1: Clone and Install

```bash
git clone https://github.com/enocholamiju55-ui/ai-universe.git
cd ai-universe
npm install -g wrangler
```

### Step 2: Login to Cloudflare

```bash
wrangler login
```

This opens a browser window to authorize Wrangler with your Cloudflare account.

### Step 3: Deploy

```bash
wrangler deploy
```

Wrangler reads `wrangler.toml`, uploads `worker.js`, and serves the `public/` directory as static assets.

### Step 4: Verify

Visit the deployed URL (shown after deployment) to use the AI chat.

## Workers AI Setup

Workers AI is bound automatically via the `[ai]` section in `wrangler.toml`:

```toml
[ai]
binding = "AI"
```

The model used is `@cf/meta/llama-3.1-8b-instruct`. No API keys or secrets are required — Workers AI runs within Cloudflare's infrastructure.

## Usage Limits and Pricing

- **Workers AI** has a free tier with limited daily neurons (compute units). Check the [Cloudflare Workers AI pricing page](https://developers.cloudflare.com/workers/ai/pricing/) for current limits.
- **Cloudflare Workers** free plan includes 100,000 requests per day. Paid plans offer higher limits.
- Excessive usage may incur charges. Monitor your usage in the [Cloudflare Dashboard](https://dash.cloudflare.com/).

## Privacy Considerations

- Chat messages are sent to Cloudflare's AI service for processing.
- No data is stored permanently by this application.
- Do not share sensitive personal information in chat messages.
- Review [Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/) for data handling details.

## Rate Limiting

- The application does not include built-in rate limiting.
- For production use, consider adding rate limiting via Cloudflare's [Rate Limiting rules](https://developers.cloudflare.com/waf/rate-limiting-rules/) or in the Worker itself.
- Free-tier Workers AI has daily usage caps that act as a natural rate limit.

## Security Notes

- No API keys, secrets, or passwords are stored in this repository.
- No payment collection or user-account features are included.
- CORS is configured to allow cross-origin requests from any origin (`*`). Restrict this in production if needed.
