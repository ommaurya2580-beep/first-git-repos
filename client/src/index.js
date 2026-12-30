// [Cadence Suggestion] Missing documentation for application entry point and deprecated ReactDOM.render usage.
// Why: The file lacks standard documentation for the React entry point. Additionally, ReactDOM.render is deprecated in React 18+ in favor of createRoot, which is a significant maintenance risk for future upgrades, though it remains functional. Adding JSDoc clarifies intent and the deprecation status.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);