// [Cadence Suggestion] Added documentation note regarding ReactDOM.render deprecation.
// Why: ReactDOM.render is deprecated in React 18. Per the strict guardrail against altering runtime code, a review comment was added to flag this issue instead of refactoring to createRoot.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);