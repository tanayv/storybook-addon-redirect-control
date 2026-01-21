import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/preset.ts',
    manager: 'src/manager.tsx',
    preview: 'src/preview.tsx',
  },
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: [
    '@storybook/blocks',
    '@storybook/components',
    '@storybook/manager-api',
    '@storybook/preview-api',
    '@storybook/theming',
    '@storybook/types',
    'react',
    'react-dom',
  ],
});
