// [Cadence Suggestion] Added JSDoc documentation to the entry point highlighting the deprecation of ReactDOM.render in React 18+.
// Why: The file uses ReactDOM.render, which is deprecated in React 18+. Since the guardrail forbids running code changes, adding documentation clarifies the maintenance risk and intent without altering runtime behavior.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);