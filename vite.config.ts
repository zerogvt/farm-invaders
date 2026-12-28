import { defineConfig } from 'vite'

// GitHub Pages serves the game from /farm-invaders/. Relative asset URLs work
// there and at any other path.
export default defineConfig({
  base: './',
  build: { target: 'es2022' },
})
