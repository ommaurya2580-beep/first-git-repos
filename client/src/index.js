// [Cadence Suggestion] Added documentation note regarding ReactDOM.render deprecation in React 18 and a defensive check comment.
// Why: The code uses the legacy ReactDOM.render API, which is deprecated in React 18 in favor of createRoot. While the runtime behavior remains identical, it is critical to document this technical debt for future migration. Additionally, noting the assumption that the 'root' element exists in the DOM ensures developers are aware of this external dependency.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);