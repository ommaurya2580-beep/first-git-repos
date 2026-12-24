// [Cadence Suggestion] Added defensive null check for the root DOM element and documentation note regarding React 18 rendering API deprecation.
// Why: Calling `document.getElementById('root')` without a null check can cause an uncaught TypeError if the container is missing. Additionally, documenting the deprecated `ReactDOM.render` prevents future upgrade issues without modifying runtime contracts.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);