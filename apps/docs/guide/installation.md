# Installation

## Prerequisites

- **Node.js** 18 or higher
- **pnpm** (recommended) or npm/yarn

## Quick Install

```bash
# Clone the repository
git clone https://github.com/your-username/ai-chat-starter.git
cd ai-chat-starter

# Install dependencies
pnpm install

# Start development
pnpm dev
```

This will start:

- **Web App**: http://localhost:3000
- **Documentation**: http://localhost:3001

## Environment Variables

Create a `.env` file in the project root for AI service integration:

```env
# OpenAI
OPENAI_API_KEY=sk-your-openai-key

# Anthropic (optional)
ANTHROPIC_API_KEY=sk-ant-your-anthropic-key

# Custom API (optional)
CUSTOM_API_URL=https://your-api.com
CUSTOM_API_KEY=your-api-key
```

## Build for Production

```bash
# Build all apps
pnpm build

# Build specific app
pnpm --filter web build
pnpm --filter docs build
```

## Development Commands

```bash
# Start all development servers
pnpm dev

# Run linting
pnpm lint

# Format code
pnpm format
```

## IDE Setup

### Recommended VS Code Extensions

- Vue Language Features (Volar)
- TypeScript Vue Plugin (Volar)
- ESLint
- Prettier

### Settings

The project includes optimized VS Code settings in `.vscode/settings.json`.

## Troubleshooting

### Port Conflicts

Change ports if needed:

```bash
# Web app on port 3002
cd apps/web && pnpm dev --port 3002

# Docs on port 3003
cd apps/docs && pnpm dev --port 3003
```

### Node Version

Ensure you're using Node.js 18+:

```bash
node --version
```

Use [nvm](https://github.com/nvm-sh/nvm) to manage Node versions:

```bash
nvm install 18
nvm use 18
```

### Clear Cache

If you encounter issues:

```bash
pnpm store prune
rm -rf node_modules
pnpm install
```

## Next Steps

- [Explore Components](/components/chat-container)
- [AI Integration](/guide/ai-integration)
- [Basic Example](/examples/basic-chat)
