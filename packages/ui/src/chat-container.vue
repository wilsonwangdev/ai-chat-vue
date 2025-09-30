<script setup lang="ts">
import { ref, nextTick, onMounted, toRefs, watch } from "vue";
import ChatMessage, {
  type ChatMessage as ChatMessageType,
} from "./chat-message.vue";
import ChatInput from "./chat-input.vue";

const emit = defineEmits<{
  sendMessage: [message: string];
}>();

const props = defineProps<{
  messages: ChatMessageType[];
  loading?: boolean;
  class?: string;
}>();

const messagesContainer = ref<HTMLElement>();

const scrollToBottom = async () => {
  await nextTick();
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
  }
};

const handleSendMessage = (message: string) => {
  emit("sendMessage", message);
  scrollToBottom();
};

onMounted(() => {
  scrollToBottom();
});

// Watch for new messages and scroll to bottom
const { messages } = toRefs(props);
watch(
  messages,
  () => {
    scrollToBottom();
  },
  { deep: true },
);
</script>

<template>
  <div :class="['chat-container', props.class]">
    <div ref="messagesContainer" class="chat-container__messages">
      <div v-if="props.messages.length === 0" class="chat-container__empty">
        <div class="chat-container__empty-icon">💬</div>
        <h3 class="chat-container__empty-title">Start a conversation</h3>
        <p class="chat-container__empty-description">
          Send a message to begin chatting with the AI assistant.
        </p>
      </div>

      <ChatMessage
        v-for="message in props.messages"
        :key="message.id"
        :message="message"
      />

      <div v-if="props.loading" class="chat-container__loading">
        <div class="chat-container__loading-dots">
          <span />
          <span />
          <span />
        </div>
        <span class="chat-container__loading-text">Assistant is typing...</span>
      </div>
    </div>

    <ChatInput :disabled="props.loading" @send="handleSendMessage" />
  </div>
</template>

<style scoped>
:root {
  /* Dark purple theme as default */
  --chat-container-bg: linear-gradient(
    to bottom,
    rgba(76, 29, 149, 0.8),
    rgba(45, 27, 78, 0.9)
  );
  --chat-container-border: rgba(255, 255, 255, 0.1);
  --chat-empty-text: rgba(255, 255, 255, 0.9);
  --chat-empty-desc: rgba(255, 255, 255, 0.6);
  --chat-loading-bg: rgba(139, 92, 246, 0.1);
  --chat-loading-border: rgb(139, 92, 246);
  --chat-loading-text: rgba(255, 255, 255, 0.7);
  --chat-scrollbar-track: rgba(255, 255, 255, 0.1);
  --chat-scrollbar-thumb: rgba(255, 255, 255, 0.3);
  --chat-scrollbar-thumb-hover: rgba(255, 255, 255, 0.5);
}

.chat-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--chat-container-bg);
  border-radius: 0.75rem;
  overflow: hidden;
  border: 1px solid var(--chat-container-border);
  backdrop-filter: blur(10px);
}

.chat-container__messages {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  scroll-behavior: smooth;
}

.chat-container__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
  padding: 2rem;
}

.chat-container__empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  opacity: 0.6;
}

.chat-container__empty-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--chat-empty-text);
  margin-bottom: 0.5rem;
}

.chat-container__empty-description {
  color: var(--chat-empty-desc);
  font-size: 0.875rem;
}

.chat-container__loading {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 0.5rem;
  background-color: var(--chat-loading-bg);
  border-left: 3px solid var(--chat-loading-border);
}

.chat-container__loading-dots {
  display: flex;
  gap: 0.25rem;
}

.chat-container__loading-dots span {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background-color: rgb(16, 185, 129);
  animation: loading-pulse 1.4s ease-in-out infinite both;
}

.chat-container__loading-dots span:nth-child(1) {
  animation-delay: -0.32s;
}

.chat-container__loading-dots span:nth-child(2) {
  animation-delay: -0.16s;
}

.chat-container__loading-text {
  color: var(--chat-loading-text);
  font-size: 0.875rem;
  font-style: italic;
}

@keyframes loading-pulse {
  0%,
  80%,
  100% {
    transform: scale(0);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

/* Scrollbar styling */
.chat-container__messages::-webkit-scrollbar {
  width: 0.5rem;
}

.chat-container__messages::-webkit-scrollbar-track {
  background: var(--chat-scrollbar-track);
  border-radius: 0.25rem;
}

.chat-container__messages::-webkit-scrollbar-thumb {
  background: var(--chat-scrollbar-thumb);
  border-radius: 0.25rem;
}

.chat-container__messages::-webkit-scrollbar-thumb:hover {
  background: var(--chat-scrollbar-thumb-hover);
}
</style>
