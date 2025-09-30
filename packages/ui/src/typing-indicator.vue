<script setup lang="ts">
const props = defineProps<{
  class?: string;
}>();
</script>

<template>
  <div :class="['typing-indicator', props.class]">
    <div class="typing-indicator__dots">
      <span />
      <span />
      <span />
    </div>
  </div>
</template>

<style scoped>
:root {
  /* Dark purple theme as default */
  --typing-bg: rgba(139, 92, 246, 0.1);
  --typing-dot-color: rgba(139, 92, 246, 0.8);
}

.typing-indicator {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  border-radius: 1rem;
  background-color: var(--typing-bg);
}

.typing-indicator__dots {
  display: flex;
  gap: 0.25rem;
}

.typing-indicator__dots span {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background-color: var(--typing-dot-color);
  animation: typing-bounce 1.4s ease-in-out infinite both;
}

.typing-indicator__dots span:nth-child(1) {
  animation-delay: -0.32s;
}

.typing-indicator__dots span:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes typing-bounce {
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
</style>
