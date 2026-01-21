# Storybook Addon: Redirect Control

A Storybook addon that intercepts and controls navigation/redirect attempts within your components, allowing you to test redirect behavior without leaving Storybook.

## Features

- **Intercept all navigation methods**: `window.location`, `window.open`, anchor tags, `history.pushState/replaceState`
- **Configurable behavior**: Swallow redirects, map them to specific stories, or allow certain URLs
- **Visual feedback**: See all intercepted redirects in a dedicated panel
- **Story-level configuration**: Configure redirect behavior per story using parameters
- **Toast notifications**: Optional notifications when redirects are intercepted

## Installation

```bash
npm install storybook-addon-redirect-control --save-dev
```

## Setup

Add the addon to your `.storybook/main.ts`:

```typescript
export default {
  addons: [
    // ... other addons
    'storybook-addon-redirect-control',
  ],
};
```

## Usage

### Basic Usage

By default, the addon intercepts all redirects and shows them in the "Redirect Control" panel.

### Configuration via Story Parameters

```typescript
export default {
  title: 'Components/MyComponent',
  component: MyComponent,
  parameters: {
    redirectControl: {
      enabled: true,
      showNotifications: true,
      mappings: {
        '/dashboard': 'pages-dashboard--default',
        '/profile/*': 'pages-profile--default',
      },
      allowList: [
        'https://external-api.com/*',
      ],
    },
  },
};
```

### Configuration Options

- `enabled` (boolean): Enable/disable redirect interception. Default: `true`
- `showNotifications` (boolean): Show console notifications when redirects are intercepted. Default: `true`
- `mappings` (object): Map URL patterns to Storybook story IDs
- `allowList` (array): URL patterns that should be allowed through

## Development

```bash
# Install dependencies
npm install

# Build the addon
npm run build

# Watch mode for development
npm run dev
```

## Testing

To test this addon, create a test Storybook project and link this addon:

```bash
cd storybook-addon-redirect-control
npm link

cd ../your-test-storybook
npm link storybook-addon-redirect-control
```

Then add it to your Storybook configuration and create stories that trigger redirects.

## License

MIT
