<script setup lang="ts">
import { ref } from "vue";
import { ChatContainer, type ChatMessageType } from "ui";

const messages = ref<ChatMessageType[]>([
  {
    id: "1",
    content: "Hello! I'm your AI assistant. How can I help you today?",
    role: "assistant",
    timestamp: new Date(),
  },
]);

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

  // Simulate AI response (replace with actual AI API call)
  setTimeout(
    () => {
      const assistantMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        content: `I received your message: "${content}". This is a demo response. In a real implementation, this would be connected to an AI service like OpenAI, Anthropic, or another AI provider.`,
        role: "assistant",
        timestamp: new Date(),
      };

      messages.value.push(assistantMessage);
      loading.value = false;
    },
    1000 + Math.random() * 2000,
  ); // Random delay between 1-3 seconds
};
</script>

<template>
  <div class="chat-page">
    <header class="chat-page__header">
      <h1 class="chat-page__title">AI Chat Starter</h1>
      <p class="chat-page__subtitle">
        Modern chat interface with Vue 3 & TypeScript
      </p>
    </header>

    <main class="chat-page__main">
      <ChatContainer
        :messages="messages"
        :loading="loading"
        class="chat-page__container"
        @send-message="handleSendMessage"
      />
    </main>
  </div>
</template>

<style scoped>
:root {
  /* Dark purple theme as default */
  --chat-page-bg: linear-gradient(
    135deg,
    #1a0b2e 0%,
    #2d1b4e 50%,
    #4c1d95 100%
  );
  --chat-page-text: white;
  --chat-page-header-bg: rgba(0, 0, 0, 0.3);
  --chat-page-border: rgba(255, 255, 255, 0.1);
  --chat-page-subtitle: rgba(255, 255, 255, 0.7);
  --chat-page-title-gradient: linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%);
}

.chat-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--chat-page-bg);
  background-attachment: fixed;
  color: var(--chat-page-text);
  font-family:
    "Inter",
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    sans-serif;
  position: relative;
  overflow-x: hidden;
}

.chat-page::before {
  content: "";
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background:
    radial-gradient(
      circle at 20% 80%,
      rgba(139, 92, 246, 0.3) 0%,
      transparent 50%
    ),
    radial-gradient(
      circle at 80% 20%,
      rgba(168, 85, 247, 0.3) 0%,
      transparent 50%
    ),
    radial-gradient(
      circle at 40% 40%,
      rgba(59, 130, 246, 0.2) 0%,
      transparent 50%
    );
  pointer-events: none;
  z-index: 0;
  animation: magical-glow 8s ease-in-out infinite alternate;
}

.chat-page::after {
  content: "";
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background:
    radial-gradient(
      circle at 60% 10%,
      rgba(147, 51, 234, 0.2) 0%,
      transparent 40%
    ),
    radial-gradient(
      circle at 10% 60%,
      rgba(79, 70, 229, 0.2) 0%,
      transparent 40%
    );
  pointer-events: none;
  z-index: 0;
  animation: magical-glow 10s ease-in-out infinite alternate-reverse;
}

@keyframes magical-glow {
  0% {
    opacity: 0.8;
    transform: scale(1);
  }
  100% {
    opacity: 1;
    transform: scale(1.05);
  }
}

.chat-page > * {
  position: relative;
  z-index: 1;
}

.chat-page__header {
  text-align: center;
  padding: 2rem 1rem 1rem;
  background: var(--chat-page-header-bg);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--chat-page-border);
}

.chat-page__title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  background: var(--chat-page-title-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.chat-page__subtitle {
  color: var(--chat-page-subtitle);
  font-size: 0.875rem;
  font-weight: 500;
}

.chat-page__main {
  flex: 1;
  padding: 1rem;
  display: flex;
  justify-content: center;
  align-items: stretch;
}

.chat-page__container {
  width: 100%;
  max-width: 800px;
  height: calc(100vh - 200px);
  min-height: 500px;
}

@media (max-width: 768px) {
  .chat-page__header {
    padding: 1rem;
  }

  .chat-page__title {
    font-size: 1.5rem;
  }

  .chat-page__main {
    padding: 0.5rem;
  }

  .chat-page__container {
    height: calc(100vh - 150px);
  }
}
</style>
