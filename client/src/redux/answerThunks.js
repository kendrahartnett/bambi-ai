// src/features/answer/answerThunks.js
import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { answerUploadProgress } from './answerSlice';

// <-- your thunk
export const answerCreate = createAsyncThunk(
  'answer/create',
  async (answerForm, { dispatch }) => {
    // Optional: if the server already returns the file size
    // you can read it from the `Content-Length` header after the request
    let totalBytes = 0;

    // 1️⃣  Configure axios
    const config = {
      method: 'post',
      url: '/answers',              // your API endpoint
      data: answerForm,
      headers: { 'Content-Type': 'multipart/form-data' },
      // 2️⃣  Report upload progress
      onUploadProgress: (event) => {
        const percent = Math.round((event.loaded / event.total) * 100);
        // If you don’t know total yet (event.total === undefined),
        // you can keep it 0 or set it after the first progress event.
        totalBytes = event.total || totalBytes;

        const CHUNK_SIZE = 64 * 1024; // 64 KiB
        const totalChunks = Math.ceil(totalBytes / CHUNK_SIZE);
        const chunkIndex = Math.ceil(event.loaded / CHUNK_SIZE);

        dispatch(
          answerUploadProgress({
            percent,
            loaded: event.loaded,
            total: totalBytes,
            chunkIndex,
            totalChunks,
          })
        );
      },
    };

    // 3️⃣  Make the request
    const response = await axios(config);

    // 4️⃣  Return what the UI cares about
    return response.data;  // e.g. { id, content, ... }
  }
);
