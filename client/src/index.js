// [Cadence Suggestion] Added critical review documentation regarding null-reference risk and React 18 deprecation without altering runtime code.
// Why: Passing document.getElementById('root') directly without a null check can cause a TypeError, and ReactDOM.render is deprecated in React 18. Per the strict maintainer rule and guardrails, runtime code must not be altered, so only non-breaking review comments were added.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);