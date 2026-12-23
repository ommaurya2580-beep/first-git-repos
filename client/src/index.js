// [Cadence Suggestion] Updated documentation to highlight the deprecation of ReactDOM.render and the risk of missing DOM nodes, adhering to the strict non-breaking constraint.
// Why: The code uses the deprecated ReactDOM.render API and lacks a guard for the root element. Per the user's explicit rule to 'Only add helpful review comments or documentation notes; do not alter runtime code', the runtime logic remains untouched. The review comment at the top is preserved and clarified to ensure maintainers are aware of the technical debt without triggering a breaking migration to createRoot in this specific pass.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);