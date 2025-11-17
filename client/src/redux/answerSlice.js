import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import answerService from "./answerService.js";

const initialState = {
//   loading: false,
  answer: {
    prompt: "",
    model: "",
    response: "",
    favorite: false
 
  },
  answers: [],
//  answer: null,
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  favorites: [], 
    deletedAnswerId: null,

     upload: {
    percent: 0,           // 0‑100
    loaded: 0,            // bytes already sent
    total: 0,             // total bytes (if known)
    chunkIndex: 0,        // 1‑based virtual chunk counter
    totalChunks: 0,       // number of virtual chunks (ceil(total/CHUNK_SIZE))
  },
};

export const answerCreate = createAsyncThunk("answer/create", async (answerForm) => {
  console.log("redux answerCreate answer", answerForm);
  const response = await answerService.answerCreate(answerForm);
  console.log(response);
  return response.data;
});


export const updateFavorite = createAsyncThunk("answers/update", async (favorited) => {
  console.log("redux updateFavorite favorite", favorited)
  // const { id, favorite } = favorited
  const response = await answerService.updateFavorite(favorited)
  console.log("redux updateFavorite response", response)
  return response.data
})




export const answerAll = createAsyncThunk("answers/getAll", async () => {
  console.log("redux getAll answers");
  const response = await answerService.answerGetAll();
  console.log(response);
  return response.data;
});


export const answerDelete = createAsyncThunk("answers/delete", async (id) => {
  console.log("redux answerDelete::", id);
  const response = await answerService.answerDelete(id);
  console.log(response);
  return response.data;
});



export const answerGetOne = createAsyncThunk("answers/getOne", async (id) => {
  console.log("redux answerGetOne answer id:", id);
  const response = await answerService.answerGetOne(id);
  console.log("redux answerGetOne answer response:", response);
  return response.data;
});





export const answerSlice = createSlice({
  name: "answers",
  initialState,
  reducers: {
    // <- will be dispatched from the thunk
    answerUploadProgress: (state, action) => {
      const { percent, loaded, total, chunkIndex, totalChunks } = action.payload;
      state.upload = { percent, loaded, total, chunkIndex, totalChunks };
    },

  },
  extraReducers: (builder) => {
    builder
      // Create an answer
      .addCase(answerCreate.pending, (state) => {
        console.log("answerSlice answerCreate.pending", state.status);
        state.status = "loading";
             state.upload = initialState.upload;
      })
      .addCase(answerCreate.fulfilled, (state, action) => {
        console.log("answerSlice answerCreate.fulfilled", action.payload);
     state.status = "succeeded";
        state.answer = action.payload;
            state.upload = initialState.upload;
      })
      .addCase(answerCreate.rejected, (state, action) => {
        console.log("answerSlice answerCreate.rejected");
        state.status = "failed";
        state.error = action.error.message;
              state.upload = initialState.upload;
      })

       // Delete an answer
      .addCase(answerDelete.pending, (state) => {
        console.log("answerSlice answerDelete.pending", state.status);
        state.status = "loading";
      })
      .addCase(answerDelete.fulfilled, (state, action) => {
        console.log("answerSlice answerDelete.fulfilled", action.payload.data);
        state.status = "succeeded";
     state.answers = state.answers.filter((a) => a.id !== action.payload.data); 
      })
      .addCase(answerDelete.rejected, (state, action) => {
        console.log("answerSlice answerDelete.rejected", action.error.message);
        state.status = "failed";
        state.error = action.error.message;
      })

          .addCase(updateFavorite.pending, (state, action) => {
            console.log("answerSlice updateFavorite.pending")
            state.status = "loading";
          })
          .addCase(updateFavorite.fulfilled, (state, action) => {
            console.log("answerSlice updateFavorite.fulfilled")
              state.status = "succeeded";
        state.answer = action.payload.answer;
          })
          .addCase(updateFavorite.rejected, (state, action) => {
            console.log("answerSlice updateFavorite.rejected")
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

                 // Answers get one 
      .addCase(answerGetOne.pending, (state, action) => {
        console.log("answerSlice answerGetOne.pending", action.payload);
        state.loading = true;
      })
      .addCase(answerGetOne.fulfilled, (state, action) => {
        console.log("answerSlice answerGetOne.fulfilled", action.payload.answer[0]);
        state.loading = false;
        // Updates state
        state.answer = action.payload.answer[0];
      })
      .addCase(answerGetOne.rejected, (state, action) => {
        console.log("answerSlice answerGetOne.rejected", action.payload);
        state.loading = false;
      })
      
    
  },
});

export const { answerUploadProgress } = answerSlice.actions;
export default answerSlice.reducer;

