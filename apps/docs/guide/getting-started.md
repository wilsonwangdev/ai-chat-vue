# Getting Started

Welcome to AI Chat Starter! This template provides everything you need to build modern AI chat applications with Vue 3, Nuxt 3, and TypeScript.

## What's Included

- **Pre-built Chat Components**: Complete chat interface with messages, input, and typing indicators
- **TypeScript Support**: Fully typed components with IntelliSense
- **Responsive Design**: Works on desktop, tablet, and mobile
- **AI Integration Ready**: Easy setup for OpenAI, Anthropic, or custom APIs
- **Modern Stack**: Vue 3, Nuxt 3, Vite, and Turborepo

## Quick Start

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd ai-chat-starter-nuxt
pnpm install
```

### 2. Start Development

```bash
pnpm dev
```

This starts:

- **Web app**: http://localhost:3000
- **Documentation**: http://localhost:3001

### 3. Build for Production

```bash
pnpm build
```

## Project Structure

```
├── apps/
│   ├── web/          # Vue 3 chat application
│   └── docs/         # VitePress documentation
├── packages/
│   ├── ui/           # Chat components
│   ├── eslint-config-custom/
│   └── tsconfig/
```

## Basic Usage

```vue
<template>
  <ChatContainer
    :messages="messages"
    :loading="loading"
    @send-message="handleSendMessage"
  />
</template>

<script setup>
import { ref } from 'vue'
import { ChatContainer, type ChatMessageType } from 'ui'

const messages = ref<ChatMessageType[]>([])
const loading = ref(false)

const handleSendMessage = async (content: string) => {
  // Add user message
  messages.value.push({
    id: Date.now().toString(),
    content,
    role: 'user',
    timestamp: new Date(),
  })

  // Add AI response logic here
}
</script>
```

## Next Steps

- [Installation](/guide/installation) - Detailed setup
- [Components](/components/chat-container) - Explore components
- [AI Integration](/guide/ai-integration) - Connect AI services
- [Examples](/examples/basic-chat) - Working examples
