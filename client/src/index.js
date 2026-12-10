// [Cadence Suggestion] Identify deprecation of ReactDOM.render and missing error boundary/verification for root element.
// Why: Recent React versions (18+) deprecate ReactDOM.render in favor of createRoot. Additionally, the code assumes document.getElementById('root') always succeeds and renders without checking for null, which can throw a runtime error if the DOM is not ready or the element is missing. There is also no error boundary to gracefully handle rendering failures in production.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
