// [Cadence Suggestion] Added a code review comment highlighting the deprecated ReactDOM.render API and the missing null-safety check for the root DOM element in client/src/index.js.
// Why: Per user constraints, no breaking changes or runtime code modifications were allowed. The update strictly adds helpful documentation comments to flag technical debt and potential crash risks.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);