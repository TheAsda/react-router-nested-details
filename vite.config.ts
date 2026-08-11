import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves this at /react-router-nested-details/
  base: '/react-router-nested-details/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
