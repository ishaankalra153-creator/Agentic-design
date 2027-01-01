import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { agentFiles } from './site/agent-files';

export default defineConfig({
  plugins: [react(), agentFiles(import.meta.dirname)],
  build: { outDir: 'site-dist' },
});
