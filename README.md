# Cloudflare AI Chat App Template

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/akshayvorkes-source/asb-construction-corporate-portal)

A production-ready full-stack AI chat application built with Cloudflare Workers, featuring persistent multi-session conversations, streaming responses, tool calling, and model switching. Powered by Cloudflare AI Gateway for seamless integration with leading AI models like Gemini.

## ✨ Key Features

- **Multi-Session Chat**: Create, manage, and switch between unlimited chat sessions with automatic title generation.
- **Streaming Responses**: Real-time message streaming for natural conversation flow.
- **Tool Calling**: Built-in tools for weather, web search (via SerpAPI), and extensible MCP (Model Context Protocol) integration.
- **Model Switching**: Support for multiple models (Gemini 2.5 Flash/Pro/2.0) with runtime updates.
- **Persistent State**: Cloudflare Durable Objects for session state and metadata.
- **Responsive UI**: Modern React interface with shadcn/ui components, dark mode, and mobile support.
- **Error Handling & Observability**: Comprehensive logging, client error reporting, and Cloudflare observability.
- **Session Management**: List, rename, delete sessions; bulk clear functionality.

## 🛠️ Technology Stack

### Frontend
- **React 18** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui** (New York style)
- **TanStack Query** for data fetching
- **React Router** + **Zod** for forms/validation
- **Sonner** for toasts, **Lucide** icons

### Backend
- **Cloudflare Workers** + **Hono** routing
- **Cloudflare Agents SDK** for AI orchestration
- **Durable Objects** for stateful sessions
- **OpenAI SDK** (via CF AI Gateway)
- **MCP SDK** for tool extensions

### Deployment & Tools
- **Bun** for fast development
- **Wrangler** for Cloudflare deployment
- **Vite** for build tooling

## 🚀 Quick Start

1. **Clone & Install**
   ```bash
   git clone <your-repo-url>
   cd <project-name>
   bun install
   ```

2. **Configure Environment Variables**
   Edit `wrangler.jsonc`:
   ```json
   "vars": {
     "CF_AI_BASE_URL": "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai",
     "CF_AI_API_KEY": "{your-cf-worker-ai-token}"
   }
   ```
   Optional: Add `SERPAPI_KEY` for web search.

3. **Development**
   ```bash
   bun dev
   ```
   Opens at `http://localhost:3000` (or `$PORT`).

4. **Type Generation**
   ```bash
   bun cf-typegen
   ```

## 📱 Usage

### Chat Sessions
- **New Session**: POST `/api/sessions` with `{ title?, firstMessage? }`
- **List Sessions**: GET `/api/sessions`
- **Delete Session**: DELETE `/api/sessions/:id`
- **Update Title**: PUT `/api/sessions/:id/title` with `{ title }`

### Chat API (per session: `/api/chat/:sessionId`)
- **Send Message**: POST `/chat` `{ message, model?, stream? }`
- **Get State**: GET `/messages`
- **Clear Chat**: DELETE `/clear`
- **Change Model**: POST `/model` `{ model }`

Example (JavaScript):
```js
const response = await fetch('/api/chat/session123/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message: 'Hello!', stream: true })
});
```

## 🔧 Development Workflow

- **Hot Reload**: `bun dev` auto-reloads frontend & worker.
- **Linting**: `bun lint`
- **Build**: `bun build`
- **Preview**: `bun preview`
- **Custom Routes**: Add to `worker/userRoutes.ts`.
- **Extend Tools**: Modify `worker/tools.ts` or add MCP servers in `worker/mcp-client.ts`.
- **UI Components**: Use shadcn/ui via `npx shadcn@latest add <component>`.

## ☁️ Deployment

Deploy to Cloudflare Workers with zero-config:

```bash
bun deploy
```

Or via dashboard: [workers.cloudflare.com](https://workers.cloudflare.com)

Configure secrets:
- `wrangler secret put CF_AI_API_KEY`
- Update `CF_AI_BASE_URL` in dashboard.

Custom domain & assets served automatically.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/akshayvorkes-source/asb-construction-corporate-portal)

## 🤝 Contributing

1. Fork & clone.
2. `bun install && bun dev`.
3. Make changes, test locally.
4. PR with clear description.

## 📄 License

MIT License. See [LICENSE](LICENSE) for details.

## 🙌 Support

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [Cloudflare AI Gateway](https://developers.cloudflare.com/ai-gateway/)
- Issues: [GitHub Issues](https://github.com/YOUR_USERNAME/YOUR_REPO/issues)

Built with ❤️ for the Cloudflare developer community.