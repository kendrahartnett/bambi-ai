import { response } from "express"
import answerModel from "./answerModel.js"
import axios from "axios"
import "dotenv/config"

const answerCreate = async (req, res) => {
  const { prompt,  favorite } = req.body
  const model = req.body.model || "gemma2"
  console.log("model & prompt:", model, prompt)

 const response =  await axios.post(`${process.env.OLLAMA_API}`, { model: model, prompt: prompt })

  let responseText = ""
  const responseLines = response.data.split("\n")
  for (const d of responseLines) {
    try {
      const obj = JSON.parse(d)
      responseText += obj.response
    } catch (err) {
      console.log("This llama won't hunt!")
    }
  }

console.log("responseText", responseText)

  const buildAnswer = await answerModel.create({
    prompt,
    model,
response: responseText,
favorite
  
  })
  console.log("buildAnswer", buildAnswer)
  res.status(200).json({ success: true, buildAnswer })
}

export default answerCreate
