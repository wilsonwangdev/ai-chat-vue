# Custom Styling Examples

Learn how to customize the appearance of your chat application with various themes and styles.

## Theme System

The chat components use CSS custom properties for easy theming. Here are some complete theme examples.

## Dark Theme (Default)

```css
:root {
  /* Background */
  --chat-bg: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
  --chat-container-bg: rgba(0, 0, 0, 0.8);

  /* Messages */
  --message-user-bg: rgba(59, 130, 246, 0.1);
  --message-user-border: rgb(59, 130, 246);
  --message-assistant-bg: rgba(16, 185, 129, 0.1);
  --message-assistant-border: rgb(16, 185, 129);

  /* Text */
  --text-primary: rgba(255, 255, 255, 0.9);
  --text-secondary: rgba(255, 255, 255, 0.7);
  --text-muted: rgba(255, 255, 255, 0.6);

  /* Input */
  --input-bg: rgba(255, 255, 255, 0.05);
  --input-border: rgba(255, 255, 255, 0.2);
  --input-focus-border: rgba(59, 130, 246, 0.5);

  /* Button */
  --button-primary-bg: rgb(59, 130, 246);
  --button-primary-hover: rgb(37, 99, 235);
}
```

## Light Theme

```vue
<template>
  <div class="light-theme">
    <ChatContainer
      :messages="messages"
      :loading="loading"
      @send-message="handleSendMessage"
    />
  </div>
</template>

<style>
.light-theme {
  /* Background */
  --chat-bg: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%);
  --chat-container-bg: rgba(255, 255, 255, 0.9);

  /* Messages */
  --message-user-bg: rgba(59, 130, 246, 0.1);
  --message-user-border: rgb(59, 130, 246);
  --message-assistant-bg: rgba(16, 185, 129, 0.1);
  --message-assistant-border: rgb(16, 185, 129);

  /* Text */
  --text-primary: rgba(0, 0, 0, 0.9);
  --text-secondary: rgba(0, 0, 0, 0.7);
  --text-muted: rgba(0, 0, 0, 0.6);

  /* Input */
  --input-bg: rgba(0, 0, 0, 0.05);
  --input-border: rgba(0, 0, 0, 0.2);
  --input-focus-border: rgba(59, 130, 246, 0.5);

  /* Button */
  --button-primary-bg: rgb(59, 130, 246);
  --button-primary-hover: rgb(37, 99, 235);
}

.light-theme .chat-container {
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(0, 0, 0, 0.1);
}
</style>
```

## Neon Theme

```vue
<template>
  <div class="neon-theme">
    <ChatContainer
      :messages="messages"
      :loading="loading"
      class="neon-chat"
      @send-message="handleSendMessage"
    />
  </div>
</template>

<style>
.neon-theme {
  /* Background */
  --chat-bg: radial-gradient(ellipse at center, #0a0a0a 0%, #000000 100%);
  --chat-container-bg: rgba(0, 0, 0, 0.9);

  /* Messages */
  --message-user-bg: rgba(0, 255, 255, 0.1);
  --message-user-border: rgb(0, 255, 255);
  --message-assistant-bg: rgba(255, 0, 255, 0.1);
  --message-assistant-border: rgb(255, 0, 255);

  /* Text */
  --text-primary: rgba(255, 255, 255, 0.95);
  --text-secondary: rgba(0, 255, 255, 0.8);
  --text-muted: rgba(255, 255, 255, 0.6);

  /* Input */
  --input-bg: rgba(0, 255, 255, 0.05);
  --input-border: rgba(0, 255, 255, 0.3);
  --input-focus-border: rgba(0, 255, 255, 0.8);

  /* Button */
  --button-primary-bg: rgb(0, 255, 255);
  --button-primary-hover: rgb(0, 200, 200);
}

.neon-chat {
  border: 2px solid rgba(0, 255, 255, 0.5);
  box-shadow:
    0 0 20px rgba(0, 255, 255, 0.3),
    inset 0 0 20px rgba(0, 255, 255, 0.1);
}

.neon-theme .chat-message--user {
  box-shadow: 0 0 10px rgba(0, 255, 255, 0.3);
}

.neon-theme .chat-message--assistant {
  box-shadow: 0 0 10px rgba(255, 0, 255, 0.3);
}

.neon-theme .chat-input__send-button {
  box-shadow: 0 0 15px rgba(0, 255, 255, 0.5);
}
</style>
```

## Minimal Theme

```vue
<template>
  <div class="minimal-theme">
    <ChatContainer
      :messages="messages"
      :loading="loading"
      class="minimal-chat"
      @send-message="handleSendMessage"
    />
  </div>
</template>

<style>
.minimal-theme {
  /* Background */
  --chat-bg: #ffffff;
  --chat-container-bg: #ffffff;

  /* Messages */
  --message-user-bg: #f3f4f6;
  --message-user-border: transparent;
  --message-assistant-bg: #ffffff;
  --message-assistant-border: transparent;

  /* Text */
  --text-primary: #111827;
  --text-secondary: #6b7280;
  --text-muted: #9ca3af;

  /* Input */
  --input-bg: #f9fafb;
  --input-border: #e5e7eb;
  --input-focus-border: #3b82f6;

  /* Button */
  --button-primary-bg: #3b82f6;
  --button-primary-hover: #2563eb;
}

.minimal-chat {
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.minimal-theme .chat-message {
  border-left: none;
  border-radius: 0.5rem;
  margin-bottom: 0.5rem;
}

.minimal-theme .chat-message--user {
  margin-left: 2rem;
}

.minimal-theme .chat-message--assistant {
  margin-right: 2rem;
  border: 1px solid #e5e7eb;
}
</style>
```

## Gaming Theme

```vue
<template>
  <div class="gaming-theme">
    <ChatContainer
      :messages="messages"
      :loading="loading"
      class="gaming-chat"
      @send-message="handleSendMessage"
    />
  </div>
</template>

<style>
@import url("https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap");

.gaming-theme {
  font-family: "Orbitron", monospace;

  /* Background */
  --chat-bg: linear-gradient(45deg, #0a0a0a 0%, #1a0033 50%, #000000 100%);
  --chat-container-bg: rgba(0, 0, 0, 0.8);

  /* Messages */
  --message-user-bg: rgba(0, 255, 0, 0.1);
  --message-user-border: rgb(0, 255, 0);
  --message-assistant-bg: rgba(255, 165, 0, 0.1);
  --message-assistant-border: rgb(255, 165, 0);

  /* Text */
  --text-primary: rgba(0, 255, 0, 0.9);
  --text-secondary: rgba(255, 165, 0, 0.8);
  --text-muted: rgba(255, 255, 255, 0.6);

  /* Input */
  --input-bg: rgba(0, 0, 0, 0.5);
  --input-border: rgba(0, 255, 0, 0.3);
  --input-focus-border: rgba(0, 255, 0, 0.8);

  /* Button */
  --button-primary-bg: rgb(0, 255, 0);
  --button-primary-hover: rgb(0, 200, 0);
}

.gaming-chat {
  border: 2px solid rgba(0, 255, 0, 0.5);
  position: relative;
  overflow: hidden;
}

.gaming-chat::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: repeating-linear-gradient(
    90deg,
    transparent,
    transparent 2px,
    rgba(0, 255, 0, 0.03) 2px,
    rgba(0, 255, 0, 0.03) 4px
  );
  pointer-events: none;
  z-index: 1;
}

.gaming-theme .chat-message__role {
  text-transform: uppercase;
  font-weight: 700;
  letter-spacing: 0.1em;
}

.gaming-theme .chat-message__text {
  font-family: "Courier New", monospace;
  text-shadow: 0 0 5px currentColor;
}

.gaming-theme .chat-input__send-button {
  text-transform: uppercase;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: black;
}
</style>
```

## Corporate Theme

```vue
<template>
  <div class="corporate-theme">
    <div class="corporate-header">
      <img src="/logo.svg" alt="Company Logo" class="logo" />
      <h1>Customer Support</h1>
    </div>

    <ChatContainer
      :messages="messages"
      :loading="loading"
      class="corporate-chat"
      @send-message="handleSendMessage"
    />
  </div>
</template>

<style>
.corporate-theme {
  /* Background */
  --chat-bg: #f8fafc;
  --chat-container-bg: #ffffff;

  /* Messages */
  --message-user-bg: #eff6ff;
  --message-user-border: #3b82f6;
  --message-assistant-bg: #f0fdf4;
  --message-assistant-border: #10b981;

  /* Text */
  --text-primary: #1f2937;
  --text-secondary: #4b5563;
  --text-muted: #6b7280;

  /* Input */
  --input-bg: #ffffff;
  --input-border: #d1d5db;
  --input-focus-border: #3b82f6;

  /* Button */
  --button-primary-bg: #3b82f6;
  --button-primary-hover: #2563eb;
}

.corporate-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 2rem;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.logo {
  height: 2rem;
}

.corporate-header h1 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.corporate-chat {
  margin: 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.corporate-theme .chat-message__avatar-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: 600;
}

.corporate-theme .chat-message__role {
  font-weight: 600;
  color: var(--text-primary);
}

.corporate-theme .chat-message__timestamp {
  color: var(--text-muted);
  font-size: 0.75rem;
}
</style>
```

## Custom Message Bubbles

```vue
<template>
  <div class="bubble-theme">
    <ChatContainer
      :messages="messages"
      :loading="loading"
      class="bubble-chat"
      @send-message="handleSendMessage"
    />
  </div>
</template>

<style>
.bubble-theme .chat-message {
  border-left: none;
  background: transparent;
  padding: 0.5rem 0;
}

.bubble-theme .chat-message__content {
  max-width: 70%;
  position: relative;
}

.bubble-theme .chat-message--user {
  flex-direction: row-reverse;
}

.bubble-theme .chat-message--user .chat-message__content {
  margin-left: auto;
  margin-right: 0.75rem;
}

.bubble-theme .chat-message--assistant .chat-message__content {
  margin-right: auto;
  margin-left: 0.75rem;
}

.bubble-theme .chat-message__text {
  background: var(--message-user-bg);
  border: 1px solid var(--message-user-border);
  border-radius: 1.5rem;
  padding: 0.75rem 1rem;
  position: relative;
  word-wrap: break-word;
}

.bubble-theme .chat-message--user .chat-message__text {
  background: var(--message-user-bg);
  border-color: var(--message-user-border);
}

.bubble-theme .chat-message--assistant .chat-message__text {
  background: var(--message-assistant-bg);
  border-color: var(--message-assistant-border);
}

/* Speech bubble tails */
.bubble-theme .chat-message__text::before {
  content: "";
  position: absolute;
  top: 0.75rem;
  width: 0;
  height: 0;
  border: 0.5rem solid transparent;
}

.bubble-theme .chat-message--user .chat-message__text::before {
  right: -0.9rem;
  border-left-color: var(--message-user-border);
}

.bubble-theme .chat-message--assistant .chat-message__text::before {
  left: -0.9rem;
  border-right-color: var(--message-assistant-border);
}
</style>
```

## Responsive Design

```css
/* Mobile-first responsive design */
.chat-container {
  height: 100vh;
  border-radius: 0;
}

@media (min-width: 640px) {
  .chat-container {
    height: 80vh;
    border-radius: 0.5rem;
    margin: 2rem auto;
    max-width: 600px;
  }
}

@media (min-width: 768px) {
  .chat-container {
    max-width: 700px;
  }

  .chat-message {
    padding: 1rem 1.25rem;
  }
}

@media (min-width: 1024px) {
  .chat-container {
    max-width: 800px;
    height: 85vh;
  }

  .chat-message {
    padding: 1.25rem 1.5rem;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  :root {
    --chat-bg: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
    --text-primary: rgba(255, 255, 255, 0.9);
  }
}

@media (prefers-color-scheme: light) {
  :root {
    --chat-bg: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%);
    --text-primary: rgba(0, 0, 0, 0.9);
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .chat-message {
    animation: none;
  }

  .typing-indicator__dots span {
    animation: none;
    opacity: 0.6;
  }
}
```

## Theme Switcher

```vue
<template>
  <div :class="currentTheme">
    <div class="theme-switcher">
      <button
        v-for="theme in themes"
        :key="theme.name"
        :class="{ active: currentTheme === theme.class }"
        @click="setTheme(theme.class)"
      >
        {{ theme.name }}
      </button>
    </div>

    <ChatContainer
      :messages="messages"
      :loading="loading"
      @send-message="handleSendMessage"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const currentTheme = ref("dark-theme");

const themes = [
  { name: "Dark", class: "dark-theme" },
  { name: "Light", class: "light-theme" },
  { name: "Neon", class: "neon-theme" },
  { name: "Gaming", class: "gaming-theme" },
  { name: "Corporate", class: "corporate-theme" },
];

const setTheme = (themeClass) => {
  currentTheme.value = themeClass;
  localStorage.setItem("chat-theme", themeClass);
};

onMounted(() => {
  const saved = localStorage.getItem("chat-theme");
  if (saved) {
    currentTheme.value = saved;
  }
});
</script>

<style>
.theme-switcher {
  display: flex;
  gap: 0.5rem;
  padding: 1rem;
  justify-content: center;
}

.theme-switcher button {
  padding: 0.5rem 1rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.theme-switcher button:hover {
  background: rgba(255, 255, 255, 0.2);
}

.theme-switcher button.active {
  background: var(--button-primary-bg);
  border-color: var(--button-primary-bg);
}
</style>
```

## Next Steps

- [Basic Chat Example](/examples/basic-chat) - Complete implementation
- [OpenAI Integration](/examples/openai) - Add AI functionality
- [Component Documentation](/components/chat-container) - Learn about customization options
