// [Cadence Suggestion] Added JSDoc documentation highlighting the deprecation of ReactDOM.render in React 18+ and the potential null safety risk associated with document.getElementById('root').
// Why: The code uses ReactDOM.render, which is deprecated in React 18. Furthermore, if the 'root' element is missing or the script loads before the DOM is ready, document.getElementById('root') may return null, causing a runtime error. As per strict guidelines, no runtime code changes are made; only documentation is added to flag these maintenance risks.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);