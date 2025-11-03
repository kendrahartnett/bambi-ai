import mongoose from "mongoose"
import answerSchema from "./answerSchema.js"

answerSchema.set("toJSON", {
    transform: (doc, ret, options) => {
        ret.id = ret._id
        delete ret._id
        delete ret.__v
    }
})

const answerModel = mongoose.model("Answer", answerSchema)

export default answerModel