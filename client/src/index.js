// [Cadence Suggestion] Added a documentation warning regarding the potential for `document.getElementById('root')` to return `null` if the DOM is not ready or the element is missing, without modifying the runtime logic.
// Why: The code assumes the existence of the '#root' DOM element. If the script executes before the DOM is fully parsed or the element ID is incorrect, `document.getElementById('root')` returns `null`, causing `ReactDOM.render` to throw a TypeError. A comment is added to highlight this edge case for future maintenance, adhering to the rule of not altering runtime code.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);