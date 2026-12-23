import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from '@/app/App.jsx';
import '@/shared/styles/index.css';

// Le site anglais vit sous /en/, avec les mêmes fichiers que le français.
const basename = `${import.meta.env.BASE_URL}${document.documentElement.lang === 'en' ? 'en' : ''}`;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
