# ChatInput

Message input component with auto-resize, keyboard shortcuts, and send button.

## Usage

```vue
<template>
  <ChatInput
    placeholder="Type your message..."
    :disabled="loading"
    @send="handleSendMessage"
  />
</template>

<script setup>
const loading = ref(false)

const handleSendMessage = (message: string) => {
  console.log('Message sent:', message)
}
</script>
```

## Props

| Prop          | Type      | Default                  | Description                     |
| ------------- | --------- | ------------------------ | ------------------------------- |
| `placeholder` | `string`  | `"Type your message..."` | Placeholder text for the input  |
| `disabled`    | `boolean` | `false`                  | Whether the input is disabled   |
| `class`       | `string`  | `undefined`              | Additional CSS classes to apply |

## Events

| Event  | Payload  | Description                                                  |
| ------ | -------- | ------------------------------------------------------------ |
| `send` | `string` | Emitted when user sends a message (Enter key or send button) |

## Features

### Auto-resize Textarea

The textarea automatically adjusts its height based on content, with a maximum height limit.

### Keyboard Shortcuts

- **Enter**: Send message
- **Shift + Enter**: Add new line

### Send Button

Visual send button that's only enabled when there's text to send.

### Disabled State

Input can be disabled during loading states or other conditions.

## Styling

The component uses CSS custom properties for theming:

```css
.chat-input {
  --input-bg: rgba(255, 255, 255, 0.05);
  --input-border: rgba(255, 255, 255, 0.2);
  --input-focus-border: rgba(59, 130, 246, 0.5);
  --input-text-color: white;
  --input-placeholder-color: rgba(255, 255, 255, 0.5);

  --button-bg: rgb(59, 130, 246);
  --button-hover-bg: rgb(37, 99, 235);
  --button-disabled-bg: rgba(59, 130, 246, 0.5);
}
```

## Examples

### Basic Input

```vue
<template>
  <div class="chat-app">
    <div class="messages">
      <!-- Messages here -->
    </div>
    <ChatInput @send="handleSendMessage" />
  </div>
</template>

<script setup>
import { ChatInput } from 'ui'

const handleSendMessage = (message: string) => {
  // Handle the message
  console.log('Received message:', message)
}
</script>
```

### With Loading State

```vue
<template>
  <ChatInput
    :disabled="isLoading"
    :placeholder="isLoading ? 'AI is responding...' : 'Type your message...'"
    @send="handleSendMessage"
  />
</template>

<script setup>
import { ref } from 'vue'

const isLoading = ref(false)

const handleSendMessage = async (message: string) => {
  isLoading.value = true

  try {
    // Send message to API
    await sendToAPI(message)
  } finally {
    isLoading.value = false
  }
}
</script>
```

### Custom Styling

```vue
<template>
  <ChatInput
    class="custom-input"
    placeholder="Ask me anything..."
    @send="handleSendMessage"
  />
</template>

<style>
.custom-input {
  --input-bg: rgba(16, 185, 129, 0.1);
  --input-border: rgba(16, 185, 129, 0.3);
  --input-focus-border: rgba(16, 185, 129, 0.6);
  --button-bg: rgb(16, 185, 129);
  --button-hover-bg: rgb(5, 150, 105);
}

.custom-input .chat-input__container {
  padding: 1.5rem;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 1rem 1rem 0 0;
}
</style>
```

### With Character Counter

```vue
<template>
  <div class="input-with-counter">
    <ChatInput
      v-model="currentMessage"
      :disabled="currentMessage.length > maxLength"
      @send="handleSendMessage"
    />
    <div class="character-counter">
      {{ currentMessage.length }} / {{ maxLength }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const currentMessage = ref('')
const maxLength = 500

const handleSendMessage = (message: string) => {
  if (message.length <= maxLength) {
    // Send message
    currentMessage.value = ''
  }
}
</script>

<style>
.input-with-counter {
  position: relative;
}

.character-counter {
  position: absolute;
  bottom: 0.5rem;
  right: 4rem;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.5);
  pointer-events: none;
}
</style>
```

### Mobile Optimized

```vue
<template>
  <ChatInput
    class="mobile-input"
    placeholder="Type here..."
    @send="handleSendMessage"
  />
</template>

<style>
.mobile-input {
  /* Prevent zoom on iOS */
  --input-font-size: 1rem;
}

.mobile-input .chat-input__textarea {
  font-size: var(--input-font-size);
}

@media (max-width: 768px) {
  .mobile-input .chat-input__container {
    padding: 0.75rem;
    gap: 0.5rem;
  }

  .mobile-input .chat-input__send-button {
    width: 2.25rem;
    height: 2.25rem;
  }
}
</style>
```

### With File Upload

```vue
<template>
  <div class="input-with-upload">
    <div class="upload-area" v-if="selectedFile">
      <span>{{ selectedFile.name }}</span>
      <button @click="removeFile">×</button>
    </div>

    <div class="input-container">
      <button class="upload-button" @click="triggerFileUpload">📎</button>
      <ChatInput
        :placeholder="
          selectedFile ? 'Add a message...' : 'Type your message...'
        "
        @send="handleSendMessage"
      />
    </div>

    <input ref="fileInput" type="file" hidden @change="handleFileSelect" />
  </div>
</template>

<script setup>
import { ref } from 'vue'

const selectedFile = ref<File | null>(null)
const fileInput = ref<HTMLInputElement>()

const triggerFileUpload = () => {
  fileInput.value?.click()
}

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    selectedFile.value = file
  }
}

const removeFile = () => {
  selectedFile.value = null
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

const handleSendMessage = (message: string) => {
  // Handle message with optional file
  console.log('Message:', message)
  console.log('File:', selectedFile.value)

  // Reset after sending
  selectedFile.value = null
}
</script>

<style>
.input-with-upload {
  display: flex;
  flex-direction: column;
}

.upload-area {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 1rem;
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 0.5rem 0.5rem 0 0;
  font-size: 0.875rem;
}

.input-container {
  display: flex;
  align-items: flex-end;
  gap: 0.5rem;
  padding: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.upload-button {
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
  border: none;
  border-radius: 0.5rem;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
```

## Accessibility

The component includes accessibility features:

- Proper ARIA labels
- Keyboard navigation
- Focus management
- Screen reader support
- High contrast mode compatibility

## Browser Support

The component works in all modern browsers and includes fallbacks for:

- Auto-resize functionality
- CSS custom properties
- Flexbox layout

## Related Components

- [ChatContainer](/components/chat-container) - Main chat interface
- [ChatMessage](/components/chat-message) - Individual message component
- [TypingIndicator](/components/typing-indicator) - Loading animation
