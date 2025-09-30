<script setup lang="ts">
import { ref } from "vue";

const emit = defineEmits<{
  send: [message: string];
}>();

const props = defineProps<{
  placeholder?: string;
  disabled?: boolean;
  class?: string;
}>();

const message = ref("");
const textareaRef = ref<HTMLTextAreaElement>();

const handleSubmit = () => {
  const trimmedMessage = message.value.trim();
  if (trimmedMessage && !props.disabled) {
    emit("send", trimmedMessage);
    message.value = "";
    adjustTextareaHeight();
  }
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    handleSubmit();
  }
};

const adjustTextareaHeight = () => {
  if (textareaRef.value) {
    textareaRef.value.style.height = "auto";
    textareaRef.value.style.height = `${textareaRef.value.scrollHeight}px`;
  }
};
</script>

<template>
  <div :class="['chat-input', props.class]">
    <div class="chat-input__container">
      <textarea
        ref="textareaRef"
        v-model="message"
        :placeholder="props.placeholder || 'Type your message...'"
        :disabled="props.disabled"
        class="chat-input__textarea"
        rows="1"
        @keydown="handleKeydown"
        @input="adjustTextareaHeight"
      />
      <button
        type="button"
        :disabled="!message.trim() || props.disabled"
        class="chat-input__send-button"
        @click="handleSubmit"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
:root {
  /* Dark purple theme as default */
  --input-bg: rgba(45, 27, 78, 0.3);
  --input-border-top: rgba(255, 255, 255, 0.1);
  --input-field-bg: rgba(255, 255, 255, 0.05);
  --input-field-border: rgba(255, 255, 255, 0.2);
  --input-field-focus: rgba(139, 92, 246, 0.5);
  --input-text-color: white;
  --input-placeholder-color: rgba(255, 255, 255, 0.5);
  --button-bg: rgb(139, 92, 246);
  --button-hover-bg: rgb(124, 58, 237);
  --button-disabled-bg: rgba(139, 92, 246, 0.5);
}

.chat-input {
  padding: 1rem;
  border-top: 1px solid var(--input-border-top);
  background-color: var(--input-bg);
  backdrop-filter: blur(10px);
}

.chat-input__container {
  display: flex;
  align-items: flex-end;
  gap: 0.75rem;
  max-width: 100%;
}

.chat-input__textarea {
  flex: 1;
  min-height: 2.5rem;
  max-height: 8rem;
  padding: 0.75rem 1rem;
  border: 1px solid var(--input-field-border);
  border-radius: 0.5rem;
  background-color: var(--input-field-bg);
  color: var(--input-text-color);
  font-size: 0.875rem;
  line-height: 1.5;
  resize: none;
  outline: none;
  transition: border-color 0.2s ease;
}

.chat-input__textarea:focus {
  border-color: var(--input-field-focus);
}

.chat-input__textarea:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.chat-input__textarea::placeholder {
  color: var(--input-placeholder-color);
}

.chat-input__send-button {
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
  border: none;
  border-radius: 0.5rem;
  background-color: var(--button-bg);
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease;
}

.chat-input__send-button:hover:not(:disabled) {
  background-color: var(--button-hover-bg);
}

.chat-input__send-button:disabled {
  background-color: var(--button-disabled-bg);
  cursor: not-allowed;
}
</style>
