import express from "express"
import answerCreate from "./answerCreate.js"
import updateFavorite from "./updateFavorite.js"
import answerGetAll from "./answerGetAll.js"
import answerDelete from "./answerDelete.js"
import answerGetOne from "./answerGetOne.js"

const answerRouter = express.Router()

//answer post create
answerRouter.post("/", answerCreate)
answerRouter.get("/", answerGetAll)
answerRouter.get("/details/:id", answerGetOne)

answerRouter.delete("/:id", answerDelete)

answerRouter.put("/:id/favorite", updateFavorite)


export default answerRouter

