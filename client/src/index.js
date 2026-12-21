// [Cadence Suggestion] Identified deprecation of ReactDOM.render and missing null check for root element
// Why: The code uses the legacy ReactDOM.render API which is deprecated in React 18. Additionally, it lacks a safety check to ensure the DOM element with ID 'root' exists before mounting, which can lead to runtime errors if the ID is mismatched or DOM is not ready.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
