// [Cadence Suggestion] Documented risk of legacy ReactDOM.render API and missing null-check on root DOM element.
// Why: The entry point uses the deprecated ReactDOM.render API and lacks a null-check for the root element, which can cause undefined behavior if the DOM node is missing. Added comments to highlight these potential issues for future maintenance.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
