// [Cadence Suggestion] Identified usage of deprecated `ReactDOM.render` and missing null-check for the DOM mount point.
// Why: `ReactDOM.render` is deprecated in React 18+ and may be removed in future versions. Additionally, `document.getElementById('root')` can return `null` if the element is missing from the HTML, which causes an unhandled runtime exception during app bootstrap.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);