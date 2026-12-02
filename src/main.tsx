import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { initMediaMirror } from './utils/media';
import './styles/global.css';

// Non-blocking initialization of self-hosted mirror manifest when VITE_MEDIA_MODE=mirror
void initMediaMirror();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
