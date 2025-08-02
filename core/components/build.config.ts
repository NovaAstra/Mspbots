import { resolve } from "node:path"
import { defineBuildConfig } from 'unbuild';

export default defineBuildConfig({
  clean: true,
  declaration: true,
  entries: [
    {
      builder: 'mkdist',
      input: resolve(__dirname, 'src'),
      loaders: ['vue'],
      pattern: ['**/*.vue'],
    },
    {
      builder: 'mkdist',
      format: 'esm',
      input: resolve(__dirname, 'src'),
      loaders: ['js'],
      pattern: ['**/*.ts'],
    },
  ]
});