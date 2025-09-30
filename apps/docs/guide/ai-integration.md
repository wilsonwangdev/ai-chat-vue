# AI Integration

Learn how to integrate your chat application with various AI services like OpenAI, Anthropic, and custom APIs.

## Overview

The AI Chat Starter is designed to work with any AI service. The key is to:

1. Create API routes to handle chat requests
2. Process user messages
3. Stream or return AI responses
4. Update the chat interface

## OpenAI Integration

### Installation

```bash
pnpm add openai
```

### API Route (Nuxt)

Create `server/api/chat.post.ts`:

```typescript
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default defineEventHandler(async (event) => {
  const { messages } = await readBody(event);

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: messages,
      stream: true,
    });

    // Set headers for streaming
    setHeader(event, "Content-Type", "text/plain");
    setHeader(event, "Cache-Control", "no-cache");
    setHeader(event, "Connection", "keep-alive");

    // Stream the response
    return sendStream(event, async (stream) => {
      for await (const chunk of completion) {
        const content = chunk.choices[0]?.delta?.content || "";
        if (content) {
          stream.write(content);
        }
      }
      stream.end();
    });
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to generate response",
    });
  }
});
```

### Client Integration

```vue
<script setup lang="ts">
import { ref } from "vue";
import { ChatContainer, type ChatMessageType } from "ui";

const messages = ref<ChatMessageType[]>([]);
const loading = ref(false);

const handleSendMessage = async (content: string) => {
  // Add user message
  const userMessage: ChatMessageType = {
    id: Date.now().toString(),
    content,
    role: "user",
    timestamp: new Date(),
  };
  messages.value.push(userMessage);
  loading.value = true;

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: messages.value.map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
      }),
    });

    if (!response.ok) throw new Error("Failed to send message");

    // Handle streaming response
    const reader = response.body?.getReader();
    const decoder = new TextDecoder();

    const assistantMessage: ChatMessageType = {
      id: (Date.now() + 1).toString(),
      content: "",
      role: "assistant",
      timestamp: new Date(),
    };
    messages.value.push(assistantMessage);

    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        assistantMessage.content += chunk;
      }
    }
  } catch (error) {
    console.error("Error:", error);
    // Handle error - maybe add an error message
  } finally {
    loading.value = false;
  }
};
</script>
```

## Anthropic Integration

### Installation

```bash
pnpm add @anthropic-ai/sdk
```

### API Route

```typescript
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export default defineEventHandler(async (event) => {
  const { messages } = await readBody(event);

  try {
    const response = await anthropic.messages.create({
      model: "claude-3-sonnet-20240229",
      max_tokens: 1000,
      messages: messages,
      stream: true,
    });

    setHeader(event, "Content-Type", "text/plain");

    return sendStream(event, async (stream) => {
      for await (const chunk of response) {
        if (chunk.type === "content_block_delta") {
          stream.write(chunk.delta.text);
        }
      }
      stream.end();
    });
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to generate response",
    });
  }
});
```

## Custom API Integration

For custom AI services or APIs:

```typescript
export default defineEventHandler(async (event) => {
  const { messages } = await readBody(event);

  try {
    const response = await fetch("https://your-ai-api.com/chat", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.YOUR_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages,
        // Add other parameters as needed
      }),
    });

    if (!response.ok) {
      throw new Error("API request failed");
    }

    // Handle different response types
    if (response.headers.get("content-type")?.includes("text/plain")) {
      // Streaming response
      return sendStream(event, async (stream) => {
        const reader = response.body?.getReader();
        if (reader) {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            stream.write(value);
          }
        }
        stream.end();
      });
    } else {
      // JSON response
      const data = await response.json();
      return data.message || data.content;
    }
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to process request",
    });
  }
});
```

## Environment Variables

Create a `.env` file in your project root:

```env
# OpenAI
OPENAI_API_KEY=sk-your-openai-key

# Anthropic
ANTHROPIC_API_KEY=sk-ant-your-anthropic-key

# Custom API
YOUR_API_KEY=your-custom-api-key
YOUR_API_URL=https://your-api.com
```

## Error Handling

Always implement proper error handling:

```typescript
const handleSendMessage = async (content: string) => {
  try {
    // ... your API call
  } catch (error) {
    // Add error message to chat
    const errorMessage: ChatMessageType = {
      id: Date.now().toString(),
      content: "Sorry, I encountered an error. Please try again.",
      role: "assistant",
      timestamp: new Date(),
    };
    messages.value.push(errorMessage);
  } finally {
    loading.value = false;
  }
};
```

## Rate Limiting

Consider implementing rate limiting for production:

```typescript
// Simple in-memory rate limiter
const rateLimiter = new Map();

export default defineEventHandler(async (event) => {
  const ip = getClientIP(event);
  const now = Date.now();
  const windowMs = 60000; // 1 minute
  const maxRequests = 10;

  if (!rateLimiter.has(ip)) {
    rateLimiter.set(ip, { count: 1, resetTime: now + windowMs });
  } else {
    const limit = rateLimiter.get(ip);
    if (now > limit.resetTime) {
      limit.count = 1;
      limit.resetTime = now + windowMs;
    } else {
      limit.count++;
      if (limit.count > maxRequests) {
        throw createError({
          statusCode: 429,
          statusMessage: "Too many requests",
        });
      }
    }
  }

  // Continue with your API logic...
});
```

## Next Steps

- [Explore Components](/components/chat-container) to customize the UI
- [Check Examples](/examples/openai) for complete implementations
- [Learn about Customization](/guide/customization) for theming
