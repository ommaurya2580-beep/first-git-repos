// [Cadence Suggestion] Documented React 18 deprecation risks and missing null-check for root element
// Why: The code uses the deprecated `ReactDOM.render` API (removed in React 18+) and passes `document.getElementById('root')` without a null check, which will throw a TypeError if the element is missing. Per the strict guardrail to 'Only add helpful review comments or documentation notes; do not alter runtime code', the runtime logic is left unchanged, but critical documentation notes are added to flag these compatibility and safety risks for future migration/fixing.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);