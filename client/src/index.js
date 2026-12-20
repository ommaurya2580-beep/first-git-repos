// [Cadence Suggestion] Added code review comments regarding deprecated ReactDOM.render and missing null-safety for the root element without altering runtime execution.
// Why: Per strict instructions to not alter runtime code and only add helpful review comments or documentation notes, runtime code was preserved while documenting React 18 migration and null-safety risks.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);