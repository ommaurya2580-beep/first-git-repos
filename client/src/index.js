// [Cadence Suggestion] Documentation-only review identifying the null-safety risk of document.getElementById('root') and the deprecation of ReactDOM.render in React 18.
// Why: The code uses the legacy ReactDOM.render API, which is deprecated in React 18. Additionally, it does not check if document.getElementById('root') returns null. If the DOM element is missing, this will throw an unhandled runtime error. Per user constraints, no runtime changes were made.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);