// [Cadence Suggestion] Identified deprecated `ReactDOM.render` usage (React 18+) and missing null-check for `document.getElementById('root')`, which causes a crash if the DOM node is absent.
// Why: Modern React (v18+) deprecates `ReactDOM.render` in favor of `createRoot`. Additionally, passing `null` to the mount point without validation triggers a runtime error; adding a guard is standard practice for bootstrapping React apps.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);