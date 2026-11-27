import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App.tsx';
import './site.css';

const root = document.getElementById('root');
if (!root) throw new Error('Missing portfolio root');
if (root.hasChildNodes()) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
