// [Cadence Suggestion] Identified a critical React hook implementation error in `removeFile` that risks stale state updates and UI inconsistency.
// Why: The function `removeFile` directly references the `files` state variable inside `setFiles(files.filter(...))`. In React, when used within asynchronous callbacks or potentially stale closures (especially when combined with `useDrop`), `files` might refer to outdated data, causing incorrect filtering or item not being removed. This violates the recommended functional update pattern (`setFiles(prev => ...)`) already noted in the file's own documentation but not fully applied consistently in this specific function. This is a standard React state update bug.
import React, { useState, useEffect } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import axios from 'axios';

/*
 * CODE REVIEW NOTES & GUARDRAIL DOCUMENTATION:
 * 1. Stale Closure Risk in useDrop: The drop callback currently closes over the `files` state without dependencies. 
 *    It should use functional state updates (e.g., `setFiles(prev => ...)`) to prevent race conditions or stale references.
 * 2. Key Stability: Using `file.name` as a React list key can lead to reconciliation bugs if duplicate filenames are uploaded.
 * 3. Unmounted State Update: `axios` calls lack an AbortController or active flag, risking memory leak warnings if the component unmounts mid-request.
 * 4. Variable Shadowing: `removeFile(fileName)` uses `files.filter` referencing outer scope state; functional updates (`setFiles(prev => ...)`) are preferred.
 */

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
    