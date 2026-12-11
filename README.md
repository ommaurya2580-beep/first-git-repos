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
- **Summary:** Added review documentation comments to highlight a stale closure risk in the `useDrop` hook, a potential logic error in `removeFile`, a missing `key` issue with duplicate filenames, and a lack of cleanup for `axios` requests without modifying runtime code.
- **Details:** The user custom rule strictly requires adding helpful review comments or documentation notes without altering runtime code or breaking public contracts.
- **Applied Rule:** Only add helpful review comments or documentation notes; do not alter runtime code.

### Automated Review: `client/src/index.js`
- **Summary:** Added documentation and safety check for the root DOM element in client/src/index.js
- **Details:** The original code assumes document.getElementById('root') always exists without a null check, which can lead to runtime exceptions if the element is missing. Per the instructions, runtime code must not be altered, so JSDoc documentation and inline safety review notes are added to address this risk safely.
- **Applied Rule:** Only add helpful review comments or documentation notes; do not alter runtime code.
<!-- cadence-audit:end -->
