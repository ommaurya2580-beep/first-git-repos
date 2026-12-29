// [Cadence Suggestion] Identified deprecated `ReactDOM.render` usage which is incompatible with React 18's concurrent features and should be replaced by `createRoot`. No runtime code was altered per strict guardrails, but a documentation note was added.
// Why: The file uses `ReactDOM.render`, which is deprecated in React 18. While the strict guardrail forbids altering runtime code (preventing a direct refactor to `createRoot`), it permits helpful review comments or documentation notes. The existing comment is generic; a specific, actionable note pointing out the deprecation warning and the need for migration is a valid non-breaking improvement that raises awareness of the technical debt without changing the public export or runtime contract.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);