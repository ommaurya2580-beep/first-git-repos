// [Cadence Suggestion] Deprecated ReactDOM.render usage and missing null-check for root DOM element
// Why: The code uses the legacy ReactDOM.render API which is deprecated in React 18. Additionally, it does not verify that document.getElementById('root') returns a valid DOM node before rendering, which can lead to runtime errors if the element is missing or removed. Per the user's guardrail, no runtime code was altered; only review comments were added to document these risks.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
