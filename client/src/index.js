// [Cadence Suggestion] Added a review comment documenting the runtime dependency on the 'root' DOM element to warn against null pointer risks if the ID is missing or script loads before DOM readiness.
// Why: The code assumes document.getElementById('root') returns a valid DOM node. If the element is missing or the script executes before the DOM is fully parsed, ReactDOM.render will fail. Per the strict rule to not alter runtime code, a documentation note was added to highlight this edge case.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);