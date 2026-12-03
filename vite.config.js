import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Chemins relatifs : fonctionne quel que soit le nom du dépôt GitHub Pages.
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      // Deux pages distinctes : la page publique n'embarque aucun code de gestion.
      input: { public: 'index.html', gestion: 'gestion.html' },
    },
  },
})
