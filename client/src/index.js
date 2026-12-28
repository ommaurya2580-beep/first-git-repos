// [Cadence Suggestion] Added critical documentation warnings and maintainer review comments regarding the potential null-reference crash caused by the absence of a null check on document.getElementById('root') and the deprecation of ReactDOM.render in React 18, strictly adhering to the non-breaking rule.
// Why: Passing document.getElementById('root') directly to ReactDOM.render without verifying its existence risks a TypeError if the root element is missing from the DOM. Furthermore, using ReactDOM.render is deprecated in React 18. Because the user strictly forbids altering runtime code, no substitutions or checks were applied; instead, authoritative review comments were injected to flag this technical debt and safety hazard for future maintenance without changing runtime execution.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);