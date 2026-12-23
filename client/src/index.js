// [Cadence Suggestion] Review comments added to flag the deprecated ReactDOM.render API and the potential runtime error if the root DOM element is missing; no runtime code alterations were made.
// Why: The code relies on the legacy ReactDOM.render signature, which is non-recommended in modern React versions, and mounts directly to document.getElementById('root') without verifying the element's existence. Since the guardrail strictly forbids altering runtime code, only documentation comments were added to highlight these issues for future maintenance teams.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);