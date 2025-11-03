import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import answerService from "./answerService.js";

const initialState = {
//   loading: false,
//   answer: {
//     prompt: "",
//     model: "",
//     response: "",
 
//   },
//   answers: [],
 answer: null,
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

export const answerCreate = createAsyncThunk("answer/create", async (answerForm) => {
  console.log("redux answerCreate answer", answerForm);
  const response = await answerService.answerCreate(answerForm);
  console.log(response);
  return response.data;
});

export const answerAll = createAsyncThunk("answers/getAll", async () => {
  console.log("redux getAll answers");
  const response = await answerService.answerGetAll();
  console.log(response);
  return response.data;
});


export const answerSlice = createSlice({
  name: "answers",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Create an answer
      .addCase(answerCreate.pending, (state) => {
        console.log("answerSlice answerCreate.pending", state.status);
        state.status = "loading";
      })
      .addCase(answerCreate.fulfilled, (state, action) => {
        console.log("answerSlice answerCreate.fulfilled", action.payload);
     state.status = "succeeded";
        state.answer = action.payload;
      })
      .addCase(answerCreate.rejected, (state, action) => {
        console.log("answerSlice answerCreate.rejected");
        state.status = "failed";
        state.error = action.error.message;
      })

      //  Get All answers
      .addCase(answerAll.pending, (state, action) => {
        console.log("answerSlice answerAll.pending", action.payload);
        state.loading = true;
      })
      .addCase(answerAll.fulfilled, (state, action) => {
        console.log("answerSlice answerAll.fulfilled", action.payload.answers);
        state.loading = false;
        state.answers = action.payload.answers;
      })
      .addCase(answerAll.rejected, (state, action) => {
        console.log("answerSlice answerAll.rejected", action.payload);
        state.loading = false;
      })

      
    
  },
});
export default answerSlice.reducer;

