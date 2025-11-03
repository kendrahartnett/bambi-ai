import express from "express"
import answerCreate from "./answerCreate.js"
import addFavorites from "./addFavorites.js"
import answerGetAll from "./answerGetAll.js"

const answerRouter = express.Router()

//answer post create
answerRouter.post("/", answerCreate)
answerRouter.get("/", answerGetAll)

answerRouter.put("answers/:id/favorite", addFavorites)


export default answerRouter

