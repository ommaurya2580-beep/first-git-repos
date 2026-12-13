// [Cadence Suggestion] Identified a critical runtime risk where document.getElementById('root') is not checked for null-safety before being passed to ReactDOM.render, and flagged the use of the deprecated legacy rendering API.
// Why: The current implementation will throw a runtime TypeError if the HTML element with the ID "root" does not exist in the DOM. Additionally, ReactDOM.render is deprecated in React 18 in favor of the new createRoot API, which requires migration planning. A missing null-guard makes the application brittle against HTML mismatches or production builds where the index.html structure might change.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
