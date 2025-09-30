# Basic Chat Example

A complete example of building a basic chat interface using the AI Chat Starter components.

## Complete Example

```vue
<template>
  <div class="chat-app">
    <header class="chat-header">
      <h1>AI Assistant</h1>
      <div class="status" :class="{ online: isOnline }">
        {{ isOnline ? "Online" : "Offline" }}
      </div>
    </header>

    <ChatContainer
      :messages="messages"
      :loading="loading"
      class="main-chat"
      @send-message="handleSendMessage"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { ChatContainer, type ChatMessageType } from "ui";

// State
const messages = ref<ChatMessageType[]>([]);
const loading = ref(false);
const isOnline = ref(true);

// Initialize with welcome message
onMounted(() => {
  const welcomeMessage: ChatMessageType = {
    id: "1",
    content: "Hello! I'm your AI assistant. How can I help you today?",
    role: "assistant",
    timestamp: new Date(),
  };
  messages.value.push(welcomeMessage);
});

// Handle sending messages
const handleSendMessage = async (content: string) => {
  // Add user message immediately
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
    // Simulate API call (replace with actual API)
    const response = await simulateAIResponse(content);

    // Add AI response
    const aiMessage: ChatMessageType = {
      id: (Date.now() + 1).toString(),
      content: response,
      role: "assistant",
      timestamp: new Date(),
    };
    messages.value.push(aiMessage);
  } catch (error) {
    // Handle error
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

// Simulate AI response (replace with actual API call)
const simulateAIResponse = async (userMessage: string): Promise<string> => {
  // Simulate network delay
  await new Promise((resolve) =>
    setTimeout(resolve, 1000 + Math.random() * 2000),
  );

  // Simple response logic (replace with actual AI integration)
  const responses = [
    `I understand you said: "${userMessage}". How can I help you further?`,
    `That's an interesting question about "${userMessage}". Let me think about that...`,
    `Thanks for sharing that. Regarding "${userMessage}", here's what I think...`,
    `I see you're asking about "${userMessage}". Here's my response...`,
  ];

  return responses[Math.floor(Math.random() * responses.length)];
};

// Simulate connection status
setInterval(() => {
  // Randomly simulate connection issues (for demo)
  if (Math.random() < 0.05) {
    isOnline.value = false;
    setTimeout(() => {
      isOnline.value = true;
    }, 2000);
  }
}, 10000);
</script>

<style scoped>
.chat-app {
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

.status {
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  background: rgba(239, 68, 68, 0.2);
  color: rgb(239, 68, 68);
  transition: all 0.3s ease;
}

.status.online {
  background: rgba(16, 185, 129, 0.2);
  color: rgb(16, 185, 129);
}

.main-chat {
  flex: 1;
  margin: 1rem;
  max-width: 800px;
  align-self: center;
  width: 100%;
}

@media (max-width: 768px) {
  .chat-header {
    padding: 1rem;
  }

  .chat-header h1 {
    font-size: 1.25rem;
  }

  .main-chat {
    margin: 0.5rem;
  }
}
</style>
```

## Step-by-Step Breakdown

### 1. Setup and Imports

```typescript
import { ref, onMounted } from "vue";
import { ChatContainer, type ChatMessageType } from "ui";
```

Import the necessary Vue composables and chat components.

### 2. State Management

```typescript
const messages = ref<ChatMessageType[]>([]);
const loading = ref(false);
const isOnline = ref(true);
```

Create reactive state for:

- `messages`: Array of chat messages
- `loading`: Whether AI is currently responding
- `isOnline`: Connection status (optional)

### 3. Message Handling

```typescript
const handleSendMessage = async (content: string) => {
  // 1. Add user message immediately
  const userMessage: ChatMessageType = {
    id: Date.now().toString(),
    content,
    role: "user",
    timestamp: new Date(),
  };
  messages.value.push(userMessage);

  // 2. Set loading state
  loading.value = true;

  // 3. Call AI API
  try {
    const response = await callAIAPI(content);
    // Add AI response...
  } catch (error) {
    // Handle errors...
  } finally {
    loading.value = false;
  }
};
```

### 4. Error Handling

Always include proper error handling:

```typescript
catch (error) {
  const errorMessage: ChatMessageType = {
    id: (Date.now() + 1).toString(),
    content: 'Sorry, I encountered an error. Please try again.',
    role: 'assistant',
    timestamp: new Date(),
  }
  messages.value.push(errorMessage)
}
```

## Enhancements

### Message Persistence

```typescript
import { watchEffect } from "vue";

// Save messages to localStorage
watchEffect(() => {
  localStorage.setItem("chat-messages", JSON.stringify(messages.value));
});

// Load messages on mount
onMounted(() => {
  const saved = localStorage.getItem("chat-messages");
  if (saved) {
    messages.value = JSON.parse(saved);
  }
});
```

### Message Timestamps

```typescript
const formatTimestamp = (date: Date) => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();

  if (diff < 60000) return "Just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;

  return date.toLocaleDateString();
};
```

### Typing Simulation

```typescript
const simulateTyping = async (response: string) => {
  loading.value = true;

  // Show typing indicator for realistic delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const aiMessage: ChatMessageType = {
    id: Date.now().toString(),
    content: "",
    role: "assistant",
    timestamp: new Date(),
  };
  messages.value.push(aiMessage);

  // Type out response character by character
  for (let i = 0; i <= response.length; i++) {
    aiMessage.content = response.slice(0, i);
    await new Promise((resolve) => setTimeout(resolve, 50));
  }

  loading.value = false;
};
```

### Message Actions

```vue
<template>
  <div class="message-actions">
    <button @click="copyMessage(message)">Copy</button>
    <button @click="regenerateResponse(message)">Regenerate</button>
    <button @click="deleteMessage(message)">Delete</button>
  </div>
</template>

<script setup>
const copyMessage = (message: ChatMessageType) => {
  navigator.clipboard.writeText(message.content)
}

const regenerateResponse = async (message: ChatMessageType) => {
  // Find the user message that prompted this response
  const messageIndex = messages.value.findIndex(m => m.id === message.id)
  const userMessage = messages.value[messageIndex - 1]

  if (userMessage && userMessage.role === 'user') {
    // Remove the AI response and regenerate
    messages.value.splice(messageIndex, 1)
    await handleSendMessage(userMessage.content)
  }
}

const deleteMessage = (message: ChatMessageType) => {
  const index = messages.value.findIndex(m => m.id === message.id)
  if (index > -1) {
    messages.value.splice(index, 1)
  }
}
</script>
```

## Next Steps

- [OpenAI Integration](/examples/openai) - Connect with OpenAI API
- [Custom Styling](/examples/styling) - Customize the appearance
- [AI Integration Guide](/guide/ai-integration) - Learn about different AI services
