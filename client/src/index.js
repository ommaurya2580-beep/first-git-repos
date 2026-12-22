// [Cadence Suggestion] Added a documentation note and safety review comment regarding the legacy ReactDOM.render API and the absence of a null check for the root DOM element.
// Why: Per the strict guardrail 'Only add helpful review comments or documentation notes; do not alter runtime code', the runtime code must remain untouched while addressing the identified deprecation and missing null-check risk through documentation.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);