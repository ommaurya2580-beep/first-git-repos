// [Cadence Suggestion] Added documentation comments highlighting the deprecation of ReactDOM.render in React 18+ and the lack of null-check for the root element, while strictly preserving runtime code integrity.
// Why: The entry point uses the legacy ReactDOM.render API, which is deprecated in React 18. Additionally, document.getElementById('root') is passed directly without a null-check, posing a risk of undefined behavior if the DOM node is missing. Per the guardrail 'do not alter runtime code', a non-breaking, comment-only improvement was made to document these risks for future maintenance.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
