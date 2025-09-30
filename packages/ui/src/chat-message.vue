<script setup lang="ts">
export interface ChatMessage {
  id: string;
  content: string;
  role: "user" | "assistant" | "system";
  timestamp: Date;
}

const props = defineProps<{
  message: ChatMessage;
  class?: string;
}>();
</script>

<template>
  <div
    :class="[
      'chat-message',
      `chat-message--${props.message.role}`,
      props.class,
    ]"
  >
    <div class="chat-message__avatar">
      <div class="chat-message__avatar-icon">
        {{ props.message.role === "user" ? "👤" : "🤖" }}
      </div>
    </div>
    <div class="chat-message__content">
      <div class="chat-message__header">
        <span class="chat-message__role">
          {{ props.message.role === "user" ? "You" : "Assistant" }}
        </span>
        <span class="chat-message__timestamp">
          {{ props.message.timestamp.toLocaleTimeString() }}
        </span>
      </div>
      <div class="chat-message__text">
        {{ props.message.content }}
      </div>
    </div>
  </div>
</template>

<style scoped>
:root {
  /* Dark purple theme as default */
  --message-user-bg: rgba(168, 85, 247, 0.1);
  --message-user-border: rgb(168, 85, 247);
  --message-assistant-bg: rgba(139, 92, 246, 0.1);
  --message-assistant-border: rgb(139, 92, 246);
  --message-system-bg: rgba(156, 163, 175, 0.1);
  --message-system-border: rgb(156, 163, 175);
  --message-avatar-bg: rgba(255, 255, 255, 0.1);
  --message-avatar-border: rgba(255, 255, 255, 0.2);
  --message-role-color: rgba(255, 255, 255, 0.9);
  --message-timestamp-color: rgba(255, 255, 255, 0.6);
  --message-text-color: rgba(255, 255, 255, 0.8);
}

.chat-message {
  display: flex;
  gap: 0.75rem;
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 0.5rem;
  transition: background-color 0.2s ease;
}

.chat-message--user {
  background-color: var(--message-user-bg);
  border-left: 3px solid var(--message-user-border);
}

.chat-message--assistant {
  background-color: var(--message-assistant-bg);
  border-left: 3px solid var(--message-assistant-border);
}

.chat-message--system {
  background-color: var(--message-system-bg);
  border-left: 3px solid var(--message-system-border);
}

.chat-message__avatar {
  flex-shrink: 0;
}

.chat-message__avatar-icon {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  background-color: var(--message-avatar-bg);
  border: 1px solid var(--message-avatar-border);
}

.chat-message__content {
  flex: 1;
  min-width: 0;
}

.chat-message__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.chat-message__role {
  font-weight: 600;
  font-size: 0.875rem;
  color: var(--message-role-color);
}

.chat-message__timestamp {
  font-size: 0.75rem;
  color: var(--message-timestamp-color);
}

.chat-message__text {
  line-height: 1.6;
  color: var(--message-text-color);
  white-space: pre-wrap;
  word-wrap: break-word;
}
</style>
