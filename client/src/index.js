// [Cadence Suggestion] Added documentation comments to highlight deprecated ReactDOM.render usage and missing null-check for the root element, adhering to the rule of not altering runtime code.
// Why: The code uses ReactDOM.render, which is deprecated in React 18 and removed in React 19. Additionally, it passes document.getElementById('root') directly without verifying if it exists, posing a risk of a TypeError. Since runtime code cannot be altered, only documentation comments were added to flag these issues.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);