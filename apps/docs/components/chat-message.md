# ChatMessage

Individual message component with role-based styling, timestamps, and avatars.

## Usage

```vue
<template>
  <ChatMessage :message="message" />
</template>

<script setup>
import { ChatMessage, type ChatMessageType } from 'ui'

const message: ChatMessageType = {
  id: '1',
  content: 'Hello, how can I help you?',
  role: 'assistant',
  timestamp: new Date(),
}
</script>
```

## Props

| Prop      | Type              | Default      | Description                     |
| --------- | ----------------- | ------------ | ------------------------------- |
| `message` | `ChatMessageType` | **required** | The message object to display   |
| `class`   | `string`          | `undefined`  | Additional CSS classes to apply |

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

### Role-based Styling

Different visual styles for user, assistant, and system messages:

- **User messages**: Blue accent with right-aligned styling
- **Assistant messages**: Green accent with left-aligned styling
- **System messages**: Gray accent for notifications

### Timestamps

Displays formatted timestamps for each message.

### Avatars

Shows emoji avatars (👤 for user, 🤖 for assistant) with customizable styling.

### Text Formatting

Supports line breaks and preserves whitespace formatting.

## Styling

The component uses CSS custom properties for theming:

```css
.chat-message {
  /* User message styling */
  --message-user-bg: rgba(59, 130, 246, 0.1);
  --message-user-border: rgb(59, 130, 246);

  /* Assistant message styling */
  --message-assistant-bg: rgba(16, 185, 129, 0.1);
  --message-assistant-border: rgb(16, 185, 129);

  /* System message styling */
  --message-system-bg: rgba(156, 163, 175, 0.1);
  --message-system-border: rgb(156, 163, 175);

  /* Text colors */
  --message-text-primary: rgba(255, 255, 255, 0.9);
  --message-text-secondary: rgba(255, 255, 255, 0.6);
}
```

## Examples

### Basic Message

```vue
<template>
  <div class="message-list">
    <ChatMessage
      v-for="message in messages"
      :key="message.id"
      :message="message"
    />
  </div>
</template>

<script setup>
import { ChatMessage, type ChatMessageType } from 'ui'

const messages: ChatMessageType[] = [
  {
    id: '1',
    content: 'Hello! How can I help you today?',
    role: 'assistant',
    timestamp: new Date('2025-01-01T10:00:00'),
  },
  {
    id: '2',
    content: 'I need help with my Vue.js project.',
    role: 'user',
    timestamp: new Date('2025-01-01T10:01:00'),
  },
  {
    id: '3',
    content: 'Connection established',
    role: 'system',
    timestamp: new Date('2025-01-01T09:59:00'),
  }
]
</script>
```

### Custom Styling

````vue
<template>
  <ChatMessage :message="message" :class="getMessageClass(message)" />
</template>

<script setup>
const getMessageClass = (message: ChatMessageType) => {
  return {
    'message-important': message.content.includes('!important'),
    'message-code': message.content.includes('```'),
    'message-long': message.content.length > 200
  }
}
</script>

<style>
.message-important {
  --message-assistant-border: rgb(239, 68, 68) !important;
  --message-assistant-bg: rgba(239, 68, 68, 0.1) !important;
}

.message-code {
  font-family: "Fira Code", monospace;
}

.message-long .chat-message__text {
  max-height: 200px;
  overflow-y: auto;
}
</style>
````

### With Custom Avatars

```vue
<template>
  <div class="custom-message">
    <div class="custom-avatar">
      <img v-if="message.role === 'user'" src="/user-avatar.png" alt="User" />
      <div v-else class="ai-avatar">🤖</div>
    </div>
    <div class="message-content">
      <div class="message-header">
        <span class="message-role">
          {{ message.role === "user" ? "You" : "AI Assistant" }}
        </span>
        <span class="message-time">
          {{ formatTime(message.timestamp) }}
        </span>
      </div>
      <div class="message-text">
        {{ message.content }}
      </div>
    </div>
  </div>
</template>

<script setup>
const formatTime = (timestamp: Date) => {
  return timestamp.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>
```

### Markdown Support

```vue
<template>
  <ChatMessage :message="message" class="markdown-message" />
</template>

<script setup>
import { marked } from 'marked'

// Custom message with markdown content
const message: ChatMessageType = {
  id: '1',
  content: `Here's some **bold text** and *italic text*.

\`\`\`javascript
const greeting = "Hello, World!";
console.log(greeting);
\`\`\`

- Item 1
- Item 2
- Item 3`,
  role: 'assistant',
  timestamp: new Date(),
}
</script>

<style>
.markdown-message .chat-message__text {
  /* Style for markdown content */
}

.markdown-message :deep(code) {
  background-color: rgba(0, 0, 0, 0.3);
  padding: 0.125rem 0.25rem;
  border-radius: 0.25rem;
}

.markdown-message :deep(pre) {
  background-color: rgba(0, 0, 0, 0.5);
  padding: 1rem;
  border-radius: 0.5rem;
  overflow-x: auto;
}
</style>
```

## Animation

Messages can be animated when they appear:

```css
.chat-message {
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(1rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

## Accessibility

The component includes accessibility features:

- Semantic HTML structure
- Proper heading hierarchy
- Screen reader friendly timestamps
- High contrast colors
- Keyboard navigation support

## Related Components

- [ChatContainer](/components/chat-container) - Main chat interface
- [ChatInput](/components/chat-input) - Message input component
- [TypingIndicator](/components/typing-indicator) - Loading animation
