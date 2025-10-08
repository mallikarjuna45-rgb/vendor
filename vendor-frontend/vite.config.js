import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc' // Keep this for React support

export default defineConfig({
  plugins: [react()], // Only the React plugin should remain
})