// [Cadence Suggestion] No static bugs found in client/src/index.js
// Why: Static AST rule scan found no safe code defect to modify; configure GROQ_API_KEY or GEMINI_API_KEY for AI semantic fixes.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
