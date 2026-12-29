// [Cadence Suggestion] Added documentation note regarding deprecated ReactDOM.render API.
// Why: ReactDOM.render is deprecated in React 18 in favor of createRoot. While replacing it would change runtime behavior (forbidden by guardrails), adding a technical debt note alerts maintainers to the compatibility risk without altering code logic or exports.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);