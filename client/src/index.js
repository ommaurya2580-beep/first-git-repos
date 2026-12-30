// [Cadence Suggestion] Added JSDoc to document deprecation risk of ReactDOM.render and potential null safety issue for 'root' element.
// Why: The file utilizes ReactDOM.render which is deprecated in React 18+. While runtime modifications are forbidden, adding documentation highlights the maintenance risk and potential edge case where document.getElementById('root') could be null if the DOM is not ready or the ID is mismatched.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);