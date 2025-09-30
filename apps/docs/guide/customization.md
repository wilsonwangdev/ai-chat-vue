# Customization

Learn how to customize the appearance and behavior of your AI chat application.

## Theming

The chat components use CSS custom properties for easy theming. You can override these variables to match your brand.

### CSS Custom Properties

```css
:root {
  /* Background gradients */
  --chat-bg: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
  --chat-container-bg: rgba(0, 0, 0, 0.8);

  /* Message colors */
  --message-user-bg: rgba(59, 130, 246, 0.1);
  --message-user-border: rgb(59, 130, 246);
  --message-assistant-bg: rgba(16, 185, 129, 0.1);
  --message-assistant-border: rgb(16, 185, 129);
  --message-system-bg: rgba(156, 163, 175, 0.1);
  --message-system-border: rgb(156, 163, 175);

  /* Text colors */
  --text-primary: rgba(255, 255, 255, 0.9);
  --text-secondary: rgba(255, 255, 255, 0.7);
  --text-muted: rgba(255, 255, 255, 0.6);

  /* Input styling */
  --input-bg: rgba(255, 255, 255, 0.05);
  --input-border: rgba(255, 255, 255, 0.2);
  --input-focus-border: rgba(59, 130, 246, 0.5);

  /* Button styling */
  --button-primary-bg: rgb(59, 130, 246);
  --button-primary-hover: rgb(37, 99, 235);

  /* Border radius */
  --border-radius-sm: 0.25rem;
  --border-radius: 0.5rem;
  --border-radius-lg: 0.75rem;
}
```

### Light Theme Example

```css
/* Light theme overrides */
.light-theme {
  --chat-bg: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%);
  --chat-container-bg: rgba(255, 255, 255, 0.9);

  --message-user-bg: rgba(59, 130, 246, 0.1);
  --message-assistant-bg: rgba(16, 185, 129, 0.1);

  --text-primary: rgba(0, 0, 0, 0.9);
  --text-secondary: rgba(0, 0, 0, 0.7);
  --text-muted: rgba(0, 0, 0, 0.6);

  --input-bg: rgba(0, 0, 0, 0.05);
  --input-border: rgba(0, 0, 0, 0.2);
}
```

## Component Customization

### Custom Message Styling

You can customize individual message appearance by passing custom classes:

````vue
<template>
  <ChatMessage :message="message" :class="getMessageClass(message)" />
</template>

<script setup>
const getMessageClass = (message) => {
  return {
    "message-important": message.content.includes("!important"),
    "message-code": message.content.includes("```"),
    "message-error":
      message.role === "system" && message.content.includes("error"),
  };
};
</script>

<style>
.message-important {
  border-left-width: 4px !important;
  background-color: rgba(239, 68, 68, 0.1) !important;
  border-left-color: rgb(239, 68, 68) !important;
}

.message-code {
  font-family: "Fira Code", monospace;
  background-color: rgba(0, 0, 0, 0.3) !important;
}

.message-error {
  background-color: rgba(239, 68, 68, 0.1) !important;
  border-left-color: rgb(239, 68, 68) !important;
}
</style>
````

### Custom Input Placeholder

```vue
<template>
  <ChatInput
    placeholder="Ask me anything about your project..."
    :disabled="loading"
    @send="handleSendMessage"
  />
</template>
```

### Custom Loading States

```vue
<template>
  <ChatContainer :messages="messages" :loading="loading" class="custom-chat">
    <!-- Custom loading slot if supported -->
    <template #loading>
      <div class="custom-loading">
        <div class="spinner"></div>
        <span>AI is thinking...</span>
      </div>
    </template>
  </ChatContainer>
</template>

<style>
.custom-loading {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  color: var(--text-secondary);
}

.spinner {
  width: 1rem;
  height: 1rem;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
```

## Avatar Customization

### Custom User Avatars

```vue
<script setup>
// In your ChatMessage component customization
const getAvatarContent = (message) => {
  if (message.role === "user") {
    return message.user?.avatar || "👤";
  }
  return message.assistant?.avatar || "🤖";
};
</script>

<template>
  <div class="chat-message__avatar-icon">
    {{ getAvatarContent(message) }}
  </div>
</template>
```

### Image Avatars

```vue
<template>
  <div class="chat-message__avatar">
    <img
      v-if="message.user?.avatarUrl"
      :src="message.user.avatarUrl"
      :alt="message.user.name"
      class="avatar-image"
    />
    <div v-else class="avatar-fallback">
      {{ message.role === "user" ? "👤" : "🤖" }}
    </div>
  </div>
</template>

<style>
.avatar-image {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  object-fit: cover;
}

.avatar-fallback {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
</style>
```

## Message Formatting

### Markdown Support

Add markdown rendering to messages:

```bash
pnpm add marked
```

```vue
<script setup>
import { marked } from "marked";

const formatMessage = (content) => {
  return marked(content);
};
</script>

<template>
  <div class="chat-message__text" v-html="formatMessage(message.content)" />
</template>

<style>
.chat-message__text :deep(code) {
  background-color: rgba(0, 0, 0, 0.3);
  padding: 0.125rem 0.25rem;
  border-radius: 0.25rem;
  font-family: "Fira Code", monospace;
}

.chat-message__text :deep(pre) {
  background-color: rgba(0, 0, 0, 0.5);
  padding: 1rem;
  border-radius: 0.5rem;
  overflow-x: auto;
  margin: 0.5rem 0;
}

.chat-message__text :deep(blockquote) {
  border-left: 3px solid rgba(255, 255, 255, 0.3);
  padding-left: 1rem;
  margin: 0.5rem 0;
  font-style: italic;
}
</style>
```

### Code Syntax Highlighting

```bash
pnpm add highlight.js
```

````vue
<script setup>
import hljs from "highlight.js";
import "highlight.js/styles/github-dark.css";

const highlightCode = (content) => {
  // Process code blocks
  return content.replace(/```(\w+)?\n([\s\S]*?)```/g, (match, lang, code) => {
    const highlighted = lang
      ? hljs.highlight(code.trim(), { language: lang }).value
      : hljs.highlightAuto(code.trim()).value;

    return `<pre><code class="hljs">${highlighted}</code></pre>`;
  });
};
</script>
````

## Responsive Design

### Mobile Optimizations

```css
@media (max-width: 768px) {
  .chat-container {
    height: 100vh;
    border-radius: 0;
  }

  .chat-message {
    padding: 0.75rem;
    margin-bottom: 0.75rem;
  }

  .chat-message__avatar-icon {
    width: 1.5rem;
    height: 1.5rem;
    font-size: 0.875rem;
  }

  .chat-input__container {
    padding: 0.75rem;
  }

  .chat-input__textarea {
    font-size: 1rem; /* Prevent zoom on iOS */
  }
}
```

### Tablet Adjustments

```css
@media (min-width: 769px) and (max-width: 1024px) {
  .chat-container {
    max-width: 90%;
    margin: 1rem auto;
  }

  .chat-message {
    padding: 0.875rem;
  }
}
```

## Animation Customization

### Message Entrance Animations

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

### Typing Animation Customization

```css
.typing-indicator__dots span {
  animation-duration: 1.2s; /* Slower animation */
  background-color: var(--button-primary-bg); /* Use theme color */
}

/* Custom bounce effect */
@keyframes custom-bounce {
  0%,
  60%,
  100% {
    transform: translateY(0);
  }
  30% {
    transform: translateY(-0.5rem);
  }
}

.typing-indicator__dots span {
  animation: custom-bounce 1.4s ease-in-out infinite both;
}
```

## Next Steps

- [View Examples](/examples/styling) for complete customization examples
- [Explore Components](/components/chat-container) for more customization options
- [Check AI Integration](/guide/ai-integration) for backend customization
