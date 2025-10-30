import "dotenv/config"
import express from "express"

const app = express()
const port = process.env.EXPRESS_PORT || 8000

app.get("/", (req, res) => {
    res.send("Hello World!")
})

app.post('/', )

app.listen(port, () => {
    console.log(`BambiAi App listening on port ${port}`)
})
