# OpenAI Integration Example

Complete example of integrating OpenAI's GPT models with the chat components.

## Installation

```bash
pnpm add openai
```

## Environment Setup

Create a `.env` file:

```env
OPENAI_API_KEY=sk-your-openai-api-key-here
```

## Backend API Route

### Nuxt 3 API Route

Create `server/api/chat.post.ts`:

```typescript
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default defineEventHandler(async (event) => {
  try {
    const { messages, model = "gpt-3.5-turbo" } = await readBody(event);

    // Validate request
    if (!messages || !Array.isArray(messages)) {
      throw createError({
        statusCode: 400,
        statusMessage: "Messages array is required",
      });
    }

    // Create completion with streaming
    const completion = await openai.chat.completions.create({
      model,
      messages: messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
      stream: true,
      max_tokens: 1000,
      temperature: 0.7,
    });

    // Set headers for streaming
    setHeader(event, "Content-Type", "text/plain; charset=utf-8");
    setHeader(event, "Cache-Control", "no-cache");
    setHeader(event, "Connection", "keep-alive");

    // Stream the response
    return sendStream(event, async (stream) => {
      try {
        for await (const chunk of completion) {
          const content = chunk.choices[0]?.delta?.content || "";
          if (content) {
            stream.write(content);
          }
        }
      } catch (error) {
        console.error("Streaming error:", error);
        stream.write("\n\n[Error: Failed to complete response]");
      } finally {
        stream.end();
      }
    });
  } catch (error) {
    console.error("OpenAI API error:", error);

    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Failed to generate response",
    });
  }
});
```

### Express.js API Route

```typescript
import express from "express";
import OpenAI from "openai";

const app = express();
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages, model = "gpt-3.5-turbo" } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required" });
    }

    const completion = await openai.chat.completions.create({
      model,
      messages: messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
      stream: true,
      max_tokens: 1000,
      temperature: 0.7,
    });

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    for await (const chunk of completion) {
      const content = chunk.choices[0]?.delta?.content || "";
      if (content) {
        res.write(content);
      }
    }

    res.end();
  } catch (error) {
    console.error("OpenAI API error:", error);
    res.status(500).json({ error: "Failed to generate response" });
  }
});
```

## Frontend Implementation

### Complete Chat Component

```vue
<template>
  <div class="openai-chat">
    <div class="chat-header">
      <h1>OpenAI Chat Assistant</h1>
      <div class="model-selector">
        <select v-model="selectedModel" :disabled="loading">
          <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
          <option value="gpt-4">GPT-4</option>
          <option value="gpt-4-turbo">GPT-4 Turbo</option>
        </select>
      </div>
    </div>

    <ChatContainer
      :messages="messages"
      :loading="loading"
      class="main-chat"
      @send-message="handleSendMessage"
    />

    <div v-if="error" class="error-banner">
      {{ error }}
      <button @click="error = null">×</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { ChatContainer, type ChatMessageType } from "ui";

// State
const messages = ref<ChatMessageType[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);
const selectedModel = ref("gpt-3.5-turbo");

// Initialize with system message
onMounted(() => {
  const systemMessage: ChatMessageType = {
    id: "system-1",
    content:
      "You are a helpful AI assistant. Provide clear, concise, and accurate responses.",
    role: "system",
    timestamp: new Date(),
  };

  const welcomeMessage: ChatMessageType = {
    id: "welcome-1",
    content: "Hello! I'm powered by OpenAI. How can I assist you today?",
    role: "assistant",
    timestamp: new Date(),
  };

  messages.value.push(systemMessage, welcomeMessage);
});

// Handle sending messages
const handleSendMessage = async (content: string) => {
  // Clear any previous errors
  error.value = null;

  // Add user message
  const userMessage: ChatMessageType = {
    id: Date.now().toString(),
    content,
    role: "user",
    timestamp: new Date(),
  };
  messages.value.push(userMessage);

  // Set loading state
  loading.value = true;

  try {
    // Prepare messages for API (exclude system messages from display)
    const apiMessages = messages.value
      .filter((msg) => msg.role !== "system" || msg.id === "system-1")
      .map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

    // Call OpenAI API
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: apiMessages,
        model: selectedModel.value,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.error || `HTTP ${response.status}: ${response.statusText}`,
      );
    }

    // Handle streaming response
    await handleStreamingResponse(response);
  } catch (err) {
    console.error("Chat error:", err);
    error.value = err.message || "Failed to send message. Please try again.";

    // Add error message to chat
    const errorMessage: ChatMessageType = {
      id: (Date.now() + 1).toString(),
      content: "Sorry, I encountered an error. Please try again.",
      role: "assistant",
      timestamp: new Date(),
    };
    messages.value.push(errorMessage);
  } finally {
    loading.value = false;
  }
};

// Handle streaming response from OpenAI
const handleStreamingResponse = async (response: Response) => {
  const reader = response.body?.getReader();
  const decoder = new TextDecoder();

  if (!reader) {
    throw new Error("No response body");
  }

  // Create assistant message
  const assistantMessage: ChatMessageType = {
    id: (Date.now() + 1).toString(),
    content: "",
    role: "assistant",
    timestamp: new Date(),
  };
  messages.value.push(assistantMessage);

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      assistantMessage.content += chunk;
    }
  } finally {
    reader.releaseLock();
  }
};

// Clear chat history
const clearChat = () => {
  messages.value = messages.value.filter((msg) => msg.role === "system");

  const welcomeMessage: ChatMessageType = {
    id: "welcome-" + Date.now(),
    content: "Chat cleared. How can I help you?",
    role: "assistant",
    timestamp: new Date(),
  };
  messages.value.push(welcomeMessage);
};

// Export chat history
const exportChat = () => {
  const chatData = {
    timestamp: new Date().toISOString(),
    model: selectedModel.value,
    messages: messages.value.filter((msg) => msg.role !== "system"),
  };

  const blob = new Blob([JSON.stringify(chatData, null, 2)], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `chat-export-${Date.now()}.json`;
  a.click();

  URL.revokeObjectURL(url);
};
</script>

<style scoped>
.openai-chat {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
  font-family:
    "Inter",
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    sans-serif;
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: rgba(0, 0, 0, 0.3);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  color: white;
}

.chat-header h1 {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
}

.model-selector select {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 0.5rem;
  color: white;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

.model-selector select:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.main-chat {
  flex: 1;
  margin: 1rem;
  max-width: 800px;
  align-self: center;
  width: 100%;
}

.error-banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: rgb(239, 68, 68);
  margin: 1rem;
  border-radius: 0.5rem;
}

.error-banner button {
  background: none;
  border: none;
  color: inherit;
  font-size: 1.25rem;
  cursor: pointer;
  padding: 0;
  width: 1.5rem;
  height: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 768px) {
  .chat-header {
    padding: 1rem;
    flex-direction: column;
    gap: 1rem;
  }

  .main-chat {
    margin: 0.5rem;
  }
}
</style>
```

## Advanced Features

### Token Usage Tracking

```typescript
// Add to your API route
const completion = await openai.chat.completions.create({
  // ... other options
  stream: false, // Disable streaming for token counting
});

const usage = completion.usage;
console.log(`Tokens used: ${usage?.total_tokens}`);

// Return usage info
return {
  message: completion.choices[0]?.message?.content,
  usage: usage,
};
```

### Function Calling

```typescript
const completion = await openai.chat.completions.create({
  model: "gpt-3.5-turbo",
  messages,
  functions: [
    {
      name: "get_weather",
      description: "Get current weather for a location",
      parameters: {
        type: "object",
        properties: {
          location: {
            type: "string",
            description: "City name",
          },
        },
        required: ["location"],
      },
    },
  ],
  function_call: "auto",
});

// Handle function calls
const message = completion.choices[0]?.message;
if (message?.function_call) {
  const functionName = message.function_call.name;
  const functionArgs = JSON.parse(message.function_call.arguments);

  // Execute function and continue conversation
  const functionResult = await executeFunction(functionName, functionArgs);

  // Add function result to conversation
  messages.push({
    role: "function",
    name: functionName,
    content: JSON.stringify(functionResult),
  });
}
```

### Rate Limiting

```typescript
// Simple rate limiter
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
          statusMessage: "Too many requests. Please try again later.",
        });
      }
    }
  }

  // Continue with OpenAI API call...
});
```

### Error Handling

```typescript
try {
  const completion = await openai.chat.completions.create({
    // ... options
  });
} catch (error) {
  if (error instanceof OpenAI.APIError) {
    console.error("OpenAI API Error:", error.status, error.message);

    // Handle specific error types
    switch (error.status) {
      case 401:
        throw createError({
          statusCode: 500,
          statusMessage: "Invalid API key",
        });
      case 429:
        throw createError({
          statusCode: 429,
          statusMessage: "Rate limit exceeded",
        });
      case 500:
        throw createError({
          statusCode: 500,
          statusMessage: "OpenAI service error",
        });
      default:
        throw createError({
          statusCode: 500,
          statusMessage: "AI service unavailable",
        });
    }
  } else {
    console.error("Unexpected error:", error);
    throw createError({
      statusCode: 500,
      statusMessage: "Internal server error",
    });
  }
}
```

## Security Considerations

### API Key Protection

- Never expose API keys in client-side code
- Use environment variables
- Implement proper authentication
- Consider using proxy endpoints

### Input Validation

```typescript
const validateMessage = (content: string) => {
  if (!content || typeof content !== "string") {
    throw new Error("Message content is required");
  }

  if (content.length > 4000) {
    throw new Error("Message too long");
  }

  // Add content filtering if needed
  const forbiddenPatterns = [
    /* ... */
  ];
  for (const pattern of forbiddenPatterns) {
    if (pattern.test(content)) {
      throw new Error("Message contains inappropriate content");
    }
  }

  return content.trim();
};
```

## Next Steps

- [Anthropic Integration](/examples/anthropic) - Alternative AI provider
- [Custom Styling](/examples/styling) - Customize the chat appearance
- [Advanced Features](/guide/ai-integration) - Learn about more AI capabilities
