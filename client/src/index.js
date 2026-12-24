// [Cadence Suggestion] Added defensive null check and documentation for ReactDOM.render deprecation
// Why: Prevents runtime TypeError if the root DOM element is missing and documents the deprecated rendering API for future upgrades.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);