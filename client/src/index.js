// [Cadence Suggestion] Added documentation comment highlighting deprecated ReactDOM.render API and missing null-safety check.
// Why: Per user constraints, no runtime code modifications or breaking changes were allowed. Strictly added a helpful code review comment flagging technical debt and potential null-reference crashes for the root element.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);