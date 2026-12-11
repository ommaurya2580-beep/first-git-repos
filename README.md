# PDF Merger — React & Express

A small full-stack PDF utility project. The repository contains a React client and an Express server with an endpoint that accepts multiple PDF files and combines their pages into one downloadable PDF.

## Features visible in the server implementation
- Accepts multiple uploaded files through the `/merge` endpoint.
- Uses Multer memory storage to receive uploaded files.
- Uses `pdf-lib` to load PDFs, copy their pages and create a merged document.
- Returns the merged document as `merged.pdf`.

## Technology Stack
**Client:** React 17, Create React App (`react-scripts`)  
**Server:** Node.js, Express, Multer, pdf-lib, CORS, dotenv (declared dependency).

## Repository Structure
```text
first-git-repos/
├── client/       # React application
├── server/
│   ├── index.js  # Express PDF merge endpoint
│   └── package.json
├── 11.html
└── README.md
```

## Run the Server
```bash
cd server
npm install
npm start
```
The server listens on port `3000`.

## Run the Client
```bash
cd client
npm install
npm start
```

## API: POST /merge
- Content type: `multipart/form-data`
- Field name: `pdfs`
- Select multiple PDF files.
- Success response: merged PDF attachment named `merged.pdf`.

Example:
```bash
curl -X POST http://localhost:3000/merge \
  -F "pdfs=@first.pdf" \
  -F "pdfs=@second.pdf" \
  --output merged.pdf
```

## Improvements to Consider
- Validate file type, file count and maximum upload size.
- Handle empty uploads and malformed PDFs with clear client errors.
- Restrict CORS to the actual frontend origin in production.
- Add automated tests and a UI for selecting, reordering and downloading PDFs.

## Author
**Om Maurya** · [GitHub](https://github.com/ommaurya2580-beep)

<!-- cadence-audit:start -->
## Cadence Maintenance Notes
### Automated Review: `client/src/App.jsx`
- **Summary:** Added review documentation comments highlighting stale closure, logic error, duplicate filename key risk, and missing cleanup.
- **Details:** The user requested review comments and documentation notes without altering runtime code, following the strict non-breaking modification guardrail.
- **Applied Rule:** Only add helpful review comments or documentation notes; do not alter runtime code.

### Automated Review: `client/src/index.js`
- **Summary:** Added documentation comment regarding the deprecation of ReactDOM.render and the missing null check for the root element.
- **Details:** Per the strict project guidelines, runtime code must not be altered. Only helpful review comments and documentation notes are added to highlight the React 18 createRoot migration path and DOM safety checks.
- **Applied Rule:** Only add helpful review comments or documentation notes; do not alter runtime code.
<!-- cadence-audit:end -->
