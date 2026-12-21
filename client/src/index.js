// [Cadence Suggestion] Added documentation comments highlighting the deprecation of `ReactDOM.render` in React 18 and the potential runtime risk of missing null-safety checks for the root DOM element.
// Why: 1. `ReactDOM.render` is deprecated in favor of `createRoot` in React 18, which is required for concurrent features. 2. The code directly passes `document.getElementById('root')` to the render function without verifying if the element exists. If the ID is incorrect or the DOM is not ready, this will throw a TypeError. A strict review requires flagging this edge-case risk.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);