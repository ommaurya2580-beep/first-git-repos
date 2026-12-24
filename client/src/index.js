// [Cadence Suggestion] Identified critical runtime error risk due to missing null check on DOM element and usage of deprecated rendering API.
// Why: The code calls `document.getElementById('root')` without verifying if the element exists. If the ID is missing in the HTML, `ReactDOM.render` will throw a TypeError because it expects a DOM container. Additionally, `ReactDOM.render` is deprecated in React 18, though still functional, representing a migration risk for future upgrades.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);