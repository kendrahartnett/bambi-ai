import mongoose from "mongoose";

const Schema = mongoose.Schema;

const answerSchema = new Schema({
  prompt: {
    type: String,
    default: "",
  },
  model: {
    type: String,
    default: "",
  },
  response: {
    type: String,
    default: "",
  },


});

export default answerSchema;
