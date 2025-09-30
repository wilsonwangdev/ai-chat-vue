import { defineConfig } from "vitepress";

// https://vitepress.vuejs.org/config/app-configs
export default defineConfig({
  title: "AI Chat Starter",
  description:
    "A modern AI chat application starter with Vue 3, Nuxt 3, and built-in components",
  ignoreDeadLinks: true,
  appearance: true, // Enable light/dark mode toggle

  head: [
    ["link", { rel: "icon", href: "/favicon.ico" }],
    ["meta", { name: "theme-color", content: "#8b5cf6" }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:locale", content: "en" }],
    [
      "meta",
      {
        property: "og:title",
        content: "AI Chat Starter | Modern Chat Components",
      },
    ],
    ["meta", { property: "og:site_name", content: "AI Chat Starter" }],
    ["meta", { property: "og:url", content: "https://your-docs-url.com/" }],
  ],

  themeConfig: {
    logo: "/logo.svg",

    nav: [
      { text: "Guide", link: "/guide/getting-started", activeMatch: "/guide/" },
      {
        text: "Components",
        link: "/components/chat-container",
        activeMatch: "/components/",
      },
      {
        text: "Examples",
        link: "/examples/basic-chat",
        activeMatch: "/examples/",
      },
    ],

    sidebar: [
      {
        text: "Getting Started",
        collapsed: false,
        items: [
          { text: "Introduction", link: "/guide/getting-started" },
          { text: "Installation", link: "/guide/installation" },
          { text: "AI Integration", link: "/guide/ai-integration" },
          { text: "Customization", link: "/guide/customization" },
        ],
      },
      {
        text: "Components",
        collapsed: false,
        items: [
          { text: "ChatContainer", link: "/components/chat-container" },
          { text: "ChatMessage", link: "/components/chat-message" },
          { text: "ChatInput", link: "/components/chat-input" },
          { text: "TypingIndicator", link: "/components/typing-indicator" },
        ],
      },
      {
        text: "Examples",
        collapsed: false,
        items: [
          { text: "Basic Chat", link: "/examples/basic-chat" },
          { text: "OpenAI Integration", link: "/examples/openai" },
          { text: "Custom Styling", link: "/examples/styling" },
        ],
      },
    ],

    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/your-username/ai-chat-starter",
      },
    ],

    footer: {
      message: "Released under the MIT License.",
      copyright: "Copyright © 2025 AI Chat Starter",
    },

    editLink: {
      pattern:
        "https://github.com/your-username/ai-chat-starter/edit/main/apps/docs/:path",
    },

    search: {
      provider: "local",
    },
  },

  markdown: {
    theme: {
      light: "github-light",
      dark: "github-dark",
    },
    codeTransformers: [
      // We use `[!!code` in demo to prevent transformation, here we revert it back.
      {
        postprocess(code) {
          return code.replace(/\[!!code/g, "[!code");
        },
      },
    ],
  },

  vite: {
    resolve: {
      alias: {
        ui: "../../../packages/ui",
      },
    },
  },
});
