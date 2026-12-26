// [Cadence Suggestion] Added documentation warning about null pointer risk if #root is missing or script loads before DOM readiness.
// Why: The code assumes document.getElementById('root') returns a valid DOM node without validation. If the element is missing or the script executes before the DOM is fully parsed, ReactDOM.render will fail with a TypeError. A review comment was added to highlight this edge case without altering runtime code.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);