import express from "express"
import answerCreate from "./answerCreate.js"
import answerFavorites from "./answerFavorites.js"
import answerGetAll from "./answerGetAll.js"

const answerRouter = express.Router()

//answer post create
answerRouter.post("/", answerCreate)
answerRouter.get("/", answerGetAll)

answerRouter.put("/favs", answerFavorites)


export default answerRouter

