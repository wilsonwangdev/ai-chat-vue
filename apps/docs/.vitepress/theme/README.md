# VitePress Theme Customization

This directory contains the custom theme for the AI Chat Starter documentation.

## Files

- `index.ts` - Theme entry point that extends the default VitePress theme
- `custom.css` - Custom CSS variables and styles
- `README.md` - This file

## Customization

The theme uses minimal customization to maintain compatibility with VitePress updates while providing basic branding.

### Brand Colors

You can customize the brand colors by modifying the CSS variables in `custom.css`:

```css
:root {
  --vp-c-brand-1: #8b5cf6; /* Primary brand color */
  --vp-c-brand-2: #7c3aed; /* Hover state */
  --vp-c-brand-3: #6d28d9; /* Active state */
  --vp-c-brand-soft: rgba(139, 92, 246, 0.14); /* Soft background */
}
```

### Font Family

The theme uses Inter font by default. You can change it by modifying:

```css
:root {
  --vp-font-family-base:
    "Your Font", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    sans-serif;
}
```

### Adding Custom Styles

Add your custom styles to the bottom of `custom.css`. The file includes examples of:

- Custom button styling
- Code block customization
- Table styling

### Advanced Customization

For more advanced customization, you can:

1. Add new Vue components to this directory
2. Import and register them in `index.ts`
3. Override VitePress default components
4. Add custom layouts

Refer to the [VitePress Theme Guide](https://vitepress.dev/guide/custom-theme) for more information.
