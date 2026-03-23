import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { libInjectCss } from 'vite-plugin-lib-inject-css'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    libInjectCss()
  ],
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/lib-index.js'),
      name: 'DistrictDashboard',
      fileName: (format) => `district-dashboard.${format}.js`,
      formats: ['es', 'umd']
    },
    rollupOptions: {
      // Externalize dependencies that should not be bundled
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react/jsx-runtime': 'jsxRuntime'
        }
      }
    }
  }
})
