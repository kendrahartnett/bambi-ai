import { useState, useEffect } from 'react'
import axios from 'axios'
import ReactMarkdown from "https://esm.sh/react-markdown@7"
import './App.css'

function App() {

const [prompt, setPrompt] = useState("")
const [ finalResponse, setFinalResponse] = useState("")
const [Aimodel, setModel] = useState("")

// useEffect(() => {
//   const getOllamaResponse = async () => {
//       const response = await axios.post(import.meta.env.VITE_OLLAMA_API_URL, { model: "gemma2", prompt: "Please tell me a joke"})
//       // console.log(response)
//       let responseText = ""
//       const responseLines = response.data.split("\n")
//       for (const d of responseLines) {
//         try { 
//           const obj = JSON.parse(d)
//           responseText += obj.response
//           // console.log(obj)
//         }
//           catch (err) {
//             console.log("This llama won't hunt.")
//           }
        
//       }
//       console.log("responseText", responseText)
//   }
// getOllamaResponse()
// }, [])


const handleSubmit = async (e) => {
  e.preventDefault()
    const response = await axios.post(import.meta.env.VITE_OLLAMA_API_URL, { model: Aimodel, prompt: prompt})
      console.log(response, "MODEL", Aimodel)
      let responseText = ""
      const responseLines = response.data.split("\n")
      for (const d of responseLines) {
        try { 
          const obj = JSON.parse(d)
          responseText += obj.response
          // console.log(obj)
        }
          catch (err) {
            console.log("This llama won't hunt.")
          }
        
      }
      console.log("responseText", responseText)
      setFinalResponse(responseText)
  }

const handleModel = (m) => {
  setModel(m)
  console.log("model", m)
}


  return (
    <>
<form onSubmit={handleSubmit}>

<select className="select w-full max-w-xs"  onChange={(e) => handleModel(e.target.value)}>
  <option >Pick ai model</option>
  <option value="gemma2">Gemma2</option>
  <option value="mistral">Mistral</option>
  <option value="deepseek-r1">Deepseek</option>

</select>

<input type="text" 
className="input input-bordered input-primary w-full max-w-xs" 
value={prompt}
onChange={(e) => setPrompt(e.target.value)}
id="prompt"
required
  />

  <button type="submit" className='btn btn-secondary'>Ask Ai</button>

</form>

{finalResponse.length > 0 && (

<ReactMarkdown>{responseText}</ReactMarkdown>

)}
    </>
  )
}

export default App
