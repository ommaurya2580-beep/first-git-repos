// [Cadence Suggestion] Added documentation to flag deprecated ReactDOM.render and missing null check
// Why: The code uses the legacy ReactDOM.render API and does not verify the existence of the root DOM element before mounting.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);