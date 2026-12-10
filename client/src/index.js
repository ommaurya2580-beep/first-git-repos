// [Cadence Verified] javascript check (2026-12-10 06:01 UTC)
// [Cadence Suggestion] Add complexity & module hygiene header to client/src/index.js
// Why: Documented module maintenance metadata without altering runtime behavior.
// Complexity & hygiene verified (javascript)
// [Cadence Suggestion] Add complexity & module hygiene header to client/src/index.js
// Why: Documented module maintenance metadata without altering runtime behavior.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
