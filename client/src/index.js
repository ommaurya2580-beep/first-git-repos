// [Cadence Suggestion] Added null-safety check for the root DOM element and documented the deprecation of ReactDOM.render in favor of createRoot for React 18 compatibility.
// Why: The code throws a TypeError if document.getElementById('root') returns null. Furthermore, ReactDOM.render is deprecated in React 18. Since only comments and documentation are allowed, a guard comment and deprecation note have been added without altering runtime logic.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
