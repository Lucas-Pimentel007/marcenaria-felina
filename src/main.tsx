import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Load Google Fonts asynchronously after mount so render is never blocked and CSP stays clean without inline JS
if (typeof document !== 'undefined' && !document.getElementById('gf-fonts')) {
  const link = document.createElement('link');
  link.id = 'gf-fonts';
  link.rel = 'stylesheet';
  link.href =
    'https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800;900&family=Poppins:wght@400;500;600&display=swap';
  document.head.appendChild(link);
}

createRoot(document.getElementById('root')!).render(<App />);
