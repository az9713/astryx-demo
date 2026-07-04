import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
// Astryx base: CSS reset + component structural styles. Design tokens (and
// light/dark values) come from the <Theme> provider's runtime injection.
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
