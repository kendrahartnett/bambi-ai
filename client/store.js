import { configureStore } from "@reduxjs/toolkit"
import answerReducer from "./src/redux/answerSlice.js"


export const store = configureStore({
    reducer: {
        answers: answerReducer,
    }
})