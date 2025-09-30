# TypingIndicator

Animated typing indicator component to show when the AI is generating a response.

## Usage

```vue
<template>
  <TypingIndicator v-if="isLoading" />
</template>

<script setup>
import { TypingIndicator } from "ui";

const isLoading = ref(true);
</script>
```

## Props

| Prop    | Type     | Default     | Description                     |
| ------- | -------- | ----------- | ------------------------------- |
| `class` | `string` | `undefined` | Additional CSS classes to apply |

## Features

### Smooth Animation

Three dots that bounce in sequence to create a natural typing effect.

### Lightweight

Minimal component with CSS-only animations for optimal performance.

### Customizable

Easy to style with CSS custom properties.

## Styling

The component uses CSS custom properties for theming:

```css
.typing-indicator {
  --indicator-bg: rgba(255, 255, 255, 0.1);
  --indicator-border-radius: 1rem;
  --indicator-padding: 0.5rem 1rem;

  --dot-size: 0.5rem;
  --dot-color: rgba(255, 255, 255, 0.6);
  --dot-gap: 0.25rem;

  --animation-duration: 1.4s;
  --animation-delay-1: -0.32s;
  --animation-delay-2: -0.16s;
}
```

## Examples

### Basic Usage

```vue
<template>
  <div class="chat-messages">
    <ChatMessage
      v-for="message in messages"
      :key="message.id"
      :message="message"
    />

    <div v-if="isTyping" class="typing-message">
      <div class="typing-avatar">🤖</div>
      <TypingIndicator />
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { ChatMessage, TypingIndicator } from "ui";

const isTyping = ref(false);
const messages = ref([]);

const simulateTyping = () => {
  isTyping.value = true;

  setTimeout(() => {
    isTyping.value = false;
    // Add the actual message
  }, 2000);
};
</script>

<style>
.typing-message {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  margin-bottom: 1rem;
}

.typing-avatar {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
}
</style>
```

### Custom Styling

```vue
<template>
  <TypingIndicator class="custom-typing" />
</template>

<style>
.custom-typing {
  --indicator-bg: rgba(16, 185, 129, 0.2);
  --dot-color: rgb(16, 185, 129);
  --dot-size: 0.375rem;
  --animation-duration: 1s;
}
</style>
```

### Different Sizes

```vue
<template>
  <div class="typing-examples">
    <TypingIndicator class="typing-small" />
    <TypingIndicator class="typing-medium" />
    <TypingIndicator class="typing-large" />
  </div>
</template>

<style>
.typing-small {
  --dot-size: 0.25rem;
  --indicator-padding: 0.25rem 0.5rem;
}

.typing-medium {
  --dot-size: 0.5rem;
  --indicator-padding: 0.5rem 1rem;
}

.typing-large {
  --dot-size: 0.75rem;
  --indicator-padding: 0.75rem 1.5rem;
  --dot-gap: 0.375rem;
}
</style>
```

### With Text

```vue
<template>
  <div class="typing-with-text">
    <TypingIndicator />
    <span class="typing-text">AI is thinking...</span>
  </div>
</template>

<style>
.typing-with-text {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  background: rgba(16, 185, 129, 0.1);
  border-radius: 0.5rem;
  border-left: 3px solid rgb(16, 185, 129);
}

.typing-text {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.875rem;
  font-style: italic;
}
</style>
```

### Different Animation Styles

```vue
<template>
  <div class="animation-examples">
    <TypingIndicator class="bounce-animation" />
    <TypingIndicator class="pulse-animation" />
    <TypingIndicator class="wave-animation" />
  </div>
</template>

<style>
/* Bounce animation (default) */
.bounce-animation .typing-indicator__dots span {
  animation: typing-bounce 1.4s ease-in-out infinite both;
}

@keyframes typing-bounce {
  0%, 80%, 100% {
    transform: scale(0);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

/* Pulse animation */
.pulse-animation .typing-indicator__dots span {
  animation: typing-pulse 1.5s ease-in-out infinite both;
}

@keyframes typing-pulse {
  0%, 100% {
    opacity: 0.3;
  }
  50% {
    opacity: 1;
  }
}

/* Wave animation */
.wave-animation .typing-indicator__dots span {
  animation: typing-wave 1.2s ease-in-out infinite both;
}

@keyframes typing-wave {
  0%, 60%, 100% {
    transform: translateY(0);
  }
  30% {
    transform: translateY(-0.5rem);
  }
}
```

### Color Themes

```vue
<template>
  <div class="theme-examples">
    <TypingIndicator class="theme-blue" />
    <TypingIndicator class="theme-green" />
    <TypingIndicator class="theme-purple" />
    <TypingIndicator class="theme-orange" />
  </div>
</template>

<style>
.theme-blue {
  --indicator-bg: rgba(59, 130, 246, 0.1);
  --dot-color: rgb(59, 130, 246);
}

.theme-green {
  --indicator-bg: rgba(16, 185, 129, 0.1);
  --dot-color: rgb(16, 185, 129);
}

.theme-purple {
  --indicator-bg: rgba(139, 92, 246, 0.1);
  --dot-color: rgb(139, 92, 246);
}

.theme-orange {
  --indicator-bg: rgba(249, 115, 22, 0.1);
  --dot-color: rgb(249, 115, 22);
}
</style>
```

### Inline Usage

```vue
<template>
  <div class="message-with-typing">
    <span>Assistant is responding</span>
    <TypingIndicator class="inline-typing" />
  </div>
</template>

<style>
.message-with-typing {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.7);
}

.inline-typing {
  --indicator-bg: transparent;
  --indicator-padding: 0;
  --dot-size: 0.25rem;
}
</style>
```

## Performance

The component is optimized for performance:

- Uses CSS animations instead of JavaScript
- Minimal DOM elements
- No external dependencies
- Lightweight CSS

## Accessibility

The component includes accessibility considerations:

- Appropriate ARIA labels for screen readers
- Respects `prefers-reduced-motion` settings
- High contrast mode support

```css
@media (prefers-reduced-motion: reduce) {
  .typing-indicator__dots span {
    animation: none;
    opacity: 0.6;
  }
}
```

## Browser Support

Works in all modern browsers with graceful fallbacks:

- CSS custom properties
- CSS animations
- Flexbox layout

## Related Components

- [ChatContainer](/components/chat-container) - Main chat interface
- [ChatMessage](/components/chat-message) - Individual message component
- [ChatInput](/components/chat-input) - Message input component
