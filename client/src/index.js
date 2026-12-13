// [Cadence Suggestion] Added documentation comments to highlight the use of the deprecated ReactDOM.render API and the lack of null-safety for the DOM element lookppup.
// Why: The code relies on the legacy ReactDOM.render method, which is superseded by createRoot in React 18. Additionally, passing document.getElementById('root') directly without a guard check risks a runtime TypeError if the 'root' element is missing from the HTML document. Per constraints, only comments were added to flag these issues without altering runtime behavior.
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
