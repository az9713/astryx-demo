import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react-swc';

// On GitHub Pages the app is served under /astryx-demo/; locally it's at /.
export default defineConfig(({command}) => ({
  base: command === 'build' ? '/astryx-demo/' : '/',
  plugins: [react()],
}));
