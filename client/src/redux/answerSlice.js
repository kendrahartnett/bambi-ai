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

       // Delete an answer
      .addCase(answerDelete.pending, (state, action) => {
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

// Save Favorites

    //      .addCase(saveFavorite.pending, (state) => {
    //     console.log("DD saveFavorite.pending", state.status);
    //     state.status = "loading";
    //   }) 
    //   .addCase(saveFavorite.fulfilled, (state, action) => {
    //     console.log("answerSlice saveFavorite.fulfilled", action.payload);
    //      if (!state.favorites.some(fav => fav.id === action.payload.id)) {
    //     state.favorites.push(action.payload);
    //   }
    //  state.status = "succeeded";
    //     state.answer = action.payload;
    //   })
    //   .addCase(saveFavorite.rejected, (state, action) => {
    //     console.log("answerSlice saveFavorite.rejected");
    //     state.status = "failed";
    //     state.error = action.error.message;
    //   })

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
export default answerSlice.reducer;

