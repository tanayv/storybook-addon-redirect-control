# Development Guide

## POC (Proof of Concept) Testing

### 1. Build the addon

```bash
cd storybook-addon-redirect-control
npm install
npm run build
```

### 2. Set up the example project

```bash
cd example
npm install
```

### 3. Run the example Storybook

```bash
npm run storybook
```

This will start Storybook at http://localhost:6006

### 4. Test the addon

1. Navigate to the "Demo/Redirect Control" stories
2. Click any of the buttons to trigger redirects
3. Check the "Redirect Control" panel at the bottom to see intercepted redirects
4. Try different stories to test various configurations:
   - **Default**: All redirects are swallowed
   - **WithMappings**: Some redirects are mapped to other stories
   - **Disabled**: Redirect interception is turned off
   - **WithAllowList**: Certain URLs are allowed through

### What's Working in the POC

- ✅ Basic redirect interception for all methods
- ✅ Manager panel showing intercepted redirects
- ✅ Story-level configuration via parameters
- ✅ Pattern matching for URL mappings and allow lists
- ✅ Console logging for debugging

### What's Next (Full Implementation)

- 🔲 Actual navigation to mapped stories (using Storybook API)
- 🔲 Toast notifications in the UI
- 🔲 More sophisticated panel with filtering and search
- 🔲 Configuration UI (instead of just parameters)
- 🔲 Better pattern matching (support for query params, etc.)
- 🔲 Export/import configuration
- 🔲 Statistics and analytics

## Development Workflow

### Watch mode

For active development, run the build in watch mode:

```bash
npm run dev
```

Then in another terminal, run the example Storybook. Changes to the addon will require restarting Storybook.

### Making changes

1. Make changes to files in `src/`
2. The build will automatically update (in watch mode)
3. Restart Storybook to see changes

## Architecture

```
src/
├── types.ts              # TypeScript interfaces and constants
├── preview.tsx           # Decorator that runs in the story iframe
├── manager.tsx           # Registers the panel in the manager
├── components/
│   └── Panel.tsx        # UI panel component
└── preset.ts            # Addon registration
```

### Key Concepts

- **Decorator**: Wraps each story and runs in the preview iframe. This is where we intercept redirects.
- **Manager**: The Storybook UI layer where our panel lives.
- **Channel**: Communication bridge between preview and manager using events.
- **Parameters**: Story-level configuration passed through Storybook's parameter system.

## Next Steps for Full Implementation

See the todo list in the main conversation for the complete list of features to implement.
