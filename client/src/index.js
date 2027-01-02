// [Cadence Suggestion] Added review comments for ReactDOM.render deprecation and null reference risk without altering runtime code.
// Why: Per strict constraints, code logic cannot be altered, so only non-breaking review comments/documentation notes were added to highlight the React 18 deprecation and potential null-reference error for missing root elements.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);