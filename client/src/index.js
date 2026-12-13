// [Cadence Suggestion] Added review comments regarding deprecated ReactDOM.render usage and missing null-safety checks.
// Why: The current implementation uses the legacy ReactDOM.render API, which is deprecated in React 18 in favor of createRoot. Additionally, the code assumes document.getElementById('root') always returns a valid DOM element without a null-check, which poses a risk of runtime errors if the HTML structure changes or is missing. As per the strict guardrail, no runtime code was modified; only documentation comments were added to highlight these technical debt and stability risks.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
