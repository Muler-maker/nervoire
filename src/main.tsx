import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/familjen-grotesk/500.css';
import '@fontsource/figtree/400.css';
import '@fontsource/figtree/500.css';
import '@fontsource/figtree/700.css';
import './styles/tokens.css';
import { Hero } from './components/hero/Hero';
import { WhatsPossible } from './components/possible/WhatsPossible';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <main>
      <Hero />
      <WhatsPossible />
    </main>
  </StrictMode>,
);
