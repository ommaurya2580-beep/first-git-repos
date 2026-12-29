// [Cadence Suggestion] Identified use of deprecated ReactDOM.render; added documentation note regarding migration to createRoot without altering runtime code.
// Why: ReactDOM.render is deprecated in React 18. While changing to createRoot would alter runtime behavior (strictly forbidden by guardrails), adding a specific technical debt note is a safe, non-breaking improvement that alerts maintainers to the compatibility risk.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);