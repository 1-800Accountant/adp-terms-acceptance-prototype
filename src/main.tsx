import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Cascade order is deliberate: tokens.css (custom properties) → ui.css
// (pui2-* component library) → app.css (screen CSS, loaded last so it may
// override pui2-* rules with equal-specificity selectors).
import './styles/tokens.css';
import './ui/ui.css';
import './styles/app.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
