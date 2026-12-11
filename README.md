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
- **Summary:** File contains a stale closure bug in the `useDrop` drop handler, a key collision risk due to using `file.name`, missing cleanup for Axios requests, and a misleading state update in `removeFile`.
- **Details:** 1. **Stale Closure**: In `useDrop`, the `drop` callback captures the initial `files` state. Although it attempts to use `setFiles(files => ...)`, it ignores the argument `files` (which is likely a specific file object, not the array) and uses the stale outer scope `files` variable, leading to incorrect reordering. 2. **Key Collision**: Using `file.name` as the React key can cause reconciliation errors if multiple files share the same name. 3. **Race Conditions**: There is no mechanism (like `AbortController` or a mounted check) to prevent state updates if the component unmounts during async Axios operations.
- **Applied Rule:** Only add helpful review comments or documentation notes; do not alter runtime code.
<!-- cadence-audit:end -->
