// store.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import answerService from "./answerService.js";


const initialState = {
  favorites: []
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case 'ADD_FAVORITE':
      return { ...state, favorites: [...state.favorites, action.payload] };
    case 'REMOVE_FAVORITE':
      return { ...state, favorites: state.favorites.filter(id => id !== action.payload) };
    default:
      return state;
  }
}


export default store;
