
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  // Build GitHub Pages dan build APK menggunakan base berbeda
  base: mode === 'github' ? '/primequest-app/' : './'
}));
