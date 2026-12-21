// [Cadence Suggestion] Identified deprecated ReactDOM.render usage and lack of null-safety for the root element. Added comments documenting these risks without altering runtime code.
// Why: Using ReactDOM.render is deprecated in React 18; for concurrent features, createRoot should be used. It is crucial to verify that document.getElementById('root') returns a correct target element to avoid failures at runtime.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);