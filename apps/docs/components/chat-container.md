# ChatContainer

The main chat interface component that combines messages, input, and loading states into a complete chat experience.

## Usage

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
  // Handle message sending logic
}
</script>
```

## Props

| Prop       | Type                | Default     | Description                                       |
| ---------- | ------------------- | ----------- | ------------------------------------------------- |
| `messages` | `ChatMessageType[]` | `[]`        | Array of chat messages to display                 |
| `loading`  | `boolean`           | `false`     | Whether the AI is currently generating a response |
| `class`    | `string`            | `undefined` | Additional CSS classes to apply                   |

## Events

| Event         | Payload  | Description                       |
| ------------- | -------- | --------------------------------- |
| `sendMessage` | `string` | Emitted when user sends a message |

## Message Type

```typescript
interface ChatMessage {
  id: string;
  content: string;
  role: "user" | "assistant" | "system";
  timestamp: Date;
}
```

## Features

### Auto-scroll

The container automatically scrolls to the bottom when new messages are added.

### Empty State

Shows a welcome message when no messages are present.

### Loading Indicator

Displays a typing indicator when `loading` is true.

### Responsive Design

Adapts to different screen sizes with mobile-optimized layouts.

## Styling

The component uses CSS custom properties for theming:

```css
.chat-container {
  --chat-container-bg: rgba(0, 0, 0, 0.8);
  --chat-container-border: rgba(255, 255, 255, 0.1);
  --chat-container-radius: 0.75rem;
}
```

## Examples

### Basic Chat

```vue
<template>
  <div class="app">
    <ChatContainer
      :messages="messages"
      :loading="loading"
      class="main-chat"
      @send-message="handleSendMessage"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ChatContainer, type ChatMessageType } from 'ui'

const messages = ref<ChatMessageType[]>([
  {
    id: '1',
    content: 'Hello! How can I help you today?',
    role: 'assistant',
    timestamp: new Date(),
  }
])

const loading = ref(false)

const handleSendMessage = async (content: string) => {
  // Add user message
  const userMessage: ChatMessageType = {
    id: Date.now().toString(),
    content,
    role: 'user',
    timestamp: new Date(),
  }
  messages.value.push(userMessage)

  // Simulate AI response
  loading.value = true
  setTimeout(() => {
    const aiMessage: ChatMessageType = {
      id: (Date.now() + 1).toString(),
      content: `You said: "${content}". This is a demo response.`,
      role: 'assistant',
      timestamp: new Date(),
    }
    messages.value.push(aiMessage)
    loading.value = false
  }, 2000)
}
</script>

<style>
.app {
  height: 100vh;
  padding: 1rem;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
}

.main-chat {
  height: 100%;
  max-width: 800px;
  margin: 0 auto;
}
</style>
```

### With Custom Styling

```vue
<template>
  <ChatContainer
    :messages="messages"
    :loading="loading"
    class="custom-chat"
    @send-message="handleSendMessage"
  />
</template>

<style>
.custom-chat {
  --chat-container-bg: rgba(16, 185, 129, 0.1);
  --chat-container-border: rgba(16, 185, 129, 0.3);
  border: 2px solid var(--chat-container-border);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}
</style>
```

### Mobile Optimized

```vue
<template>
  <div class="mobile-container">
    <ChatContainer
      :messages="messages"
      :loading="loading"
      class="mobile-chat"
      @send-message="handleSendMessage"
    />
  </div>
</template>

<style>
.mobile-container {
  height: 100vh;
  padding: 0;
}

.mobile-chat {
  height: 100%;
  border-radius: 0;
}

@media (min-width: 768px) {
  .mobile-container {
    padding: 1rem;
  }

  .mobile-chat {
    border-radius: 0.75rem;
    max-width: 600px;
    margin: 0 auto;
  }
}
</style>
```

## Accessibility

The component includes several accessibility features:

- Proper ARIA labels for screen readers
- Keyboard navigation support
- Focus management
- Semantic HTML structure

## Related Components

- [ChatMessage](/components/chat-message) - Individual message component
- [ChatInput](/components/chat-input) - Message input component
- [TypingIndicator](/components/typing-indicator) - Loading animation component
