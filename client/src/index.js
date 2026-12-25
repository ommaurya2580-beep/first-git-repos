// [Cadence Suggestion] Identified missing null check for the DOM element 'root' before passing it to ReactDOM.render.
// Why: If the DOM element with id 'root' is not present when this script executes, `document.getElementById('root')` will return `null`. Passing `null` to `ReactDOM.render` (or `createRoot`) will throw a TypeError, causing the application to fail to load. A defensive check or documentation note regarding this assumption is required to highlight this edge case.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);