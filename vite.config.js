import { defineConfig } from 'vite'
import { nodePolyfills } from 'vite-plugin-node-polyfills'
import dts from 'vite-plugin-dts'
import { writeCjsDeclarations } from './build/cjsDeclarations.js'

export default defineConfig({
  plugins: [
    dts({
      include: ['src'],
      entryRoot: 'src',
      afterBuild: writeCjsDeclarations,
    }),
    nodePolyfills({
      include: ['buffer']
    })
  ],
  build: {
    sourcemap: true,
    lib: {
      entry: 'src/index.ts',
      name: '@abw/badger-codecs',
      fileName: 'badger-codecs',
    },
    rollupOptions: {
      external: [
        "@abw/badger-utils",
        "node:buffer",
        "yaml",
      ],
      output: {
        globals: {
          '@abw/badger-utils': 'badgerUtils',
          'node:buffer': 'node_buffer',
          'yaml': 'YAML'
        }
      }
    }
  },
  test: {
    include: ['test/**/*.[jt]s'],
    exclude: ['test/library/*.[jt]s'],
    reporters: ['html'],
    outputFile: './tmp/test/index.html',
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      reportsDirectory: './tmp/coverage'
    },
  },
})

