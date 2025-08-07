import React from 'react';
import ReactDOM from 'react-dom/client';
import { ReactCounter } from './components/ReactCounter.jsx';
import SvelteCounter from './components/SvelteCounter.svelte';

// Render React component
const reactRoot = ReactDOM.createRoot(document.getElementById('react-root'));
reactRoot.render(<ReactCounter />);

// Render Svelte component
const svelteRoot = new SvelteCounter({
  target: document.getElementById('svelte-root')
});
