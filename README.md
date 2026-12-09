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
import React, { useState, useEffect } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import axios from 'axios';

const App = () => {
  const [files, setFiles] = useState([]);
  
  const handleFileChange = async (event) => {
    const uploadedFiles = Array.from(event.target.files);
    const newFiles = uploadedFiles.filter(file => file.type === 'application/pdf');
    
    // Here you would typically send the files to the backend
    const formData = new FormData();
    newFiles.forEach(file => formData.append('files', file));
    
    try {
      const response = await axios.post('/api/upload', formData);
      setFiles(prevFiles => [...prevFiles, ...response.data.files]); // Assuming the response contains the uploaded files
    } catch (error) {
      console.error('Error uploading files:', error);
    }
  };

  const removeFile = (fileName) => {
    setFiles(files.filter(file => file.name !== fileName));
  };

  const handleMerge = async () => {
    try {
      await axios.post('/api/merge', { files: files.map(file => file.name) });
      alert('Files merged successfully!');
    } catch (error) {
      console.error('Error merging files:', error);
    }
  };

  const [, drop] = useDrop(() => ({
    accept: 'file',
    drop: (item) => {
      setFiles(files => {
        const newFiles = [...files];
        const [removed] = newFiles.splice(item.index, 1);
        newFiles.splice(item.newIndex, 0, removed);
        return newFiles;
      });
    },
  }));

  return (
    <div ref={drop}>
      <input type="file" accept=".pdf" multiple onChange={handleFileChange} />
      <ul>
        {files.map((file, index) => (
          <li key={file.name} index={index}>
            {file.name}
            <button onClick={() => removeFile(file.name)}>Remove</button>
          </li>
        ))}
      </ul>
      <button onClick={handleMerge}>Merge Files</button>
    </div>
  );
};

export default App;

<!-- cadence-audit:end -->
