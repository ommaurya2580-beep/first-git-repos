// [Cadence Suggestion] Added review comments regarding ReactDOM.render deprecation and null reference risk.
// Why: The code uses the legacy ReactDOM.render API which is deprecated in React 18. Additionally, there is no guard to ensure document.getElementById('root') returns a valid DOM element, which could cause a runtime TypeError if the element is missing.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);