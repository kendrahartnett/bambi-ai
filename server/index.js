import "dotenv/config"
import express from "express"
import cors from "cors"
import mongoose from "mongoose"
// import chatCompletion from "./chatCompletion.js"
import answerRouter from "./answers/answerIndex.js"

const port = process.env.EXPRESS_PORT || 8080

const app = express()
app.use(express.json())
app.use(cors())
app.disable('x-powered-by')

app.get("/", (req, res) => {
  res.send("Hello World!")
})

// app.use("/chat", chatCompletion)


app.use("/answers", answerRouter)


app.all("/", (req, res) => {
  res.status(404).json({
    success: false,
    data: "404",
  })
})


try {
  const mongoURL = process.env.MONGODB_URL || ""
  await mongoose.connect(mongoURL)
  console.log(`Bambi ai connected to database ${mongoURL}`)

  app.listen(port, () => {
    console.log(`Bambi ai listening on port ${port}`)
  })
} catch (err) {
  console.log(err)
}


// app.listen(port, () => {
//   console.log(`Bambi ai app listening on port ${port}`)
// })
