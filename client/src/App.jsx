import { useState, useEffect } from 'react'
import axios from 'axios'
import Markdown from "react-markdown"
import './App.css'

function App() {

const [prompt, setPrompt] = useState("")
const [ finalResponse, setFinalResponse] = useState("")
const [Aimodel, setModel] = useState("")

  const [showSuccess, setShowSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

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
     setPrompt("")
     setShowSuccess(true)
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
      setShowSuccess(false)
      setFinalResponse(responseText)
  
  }

const handleModel = (m) => {
  setModel(m)
  console.log("model", m)
}


  return (
    <>


{/* <div class="container m-16">
    <div class="bubble">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
    </div>
    <div class="bubble">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
    </div>
    <div class="bubble">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
    </div>
    <div class="bubble">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
    </div>
    <div class="bubble">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
    </div>
 </div> */}


{/* <div class="card"></div> */}


<div className='flex items-center justify-center w-full mt-28'>
<form onSubmit={handleSubmit} className='card bg-base-300 p-20 rounded-2xl'>

<div className='flex'>
<select className="select w-1/2 max-w-xs"  onChange={(e) => handleModel(e.target.value)}>
  <option >Pick ai model</option>
  <option value="gemma2">Gemma2</option>
  <option value="mistral">Mistral</option>
  <option value="deepseek-r1">Deepseek</option>

</select>

<input type="text" 
className="input input-bordered input-primary w-[500px] max-w-xs" 
value={prompt}
onChange={(e) => setPrompt(e.target.value)}
id="prompt"
required
  />

  <button type="submit" className='btn btn-secondary'>Ask bambi</button>
</div>
</form></div>

  {showSuccess && (
<div className='flex flex-col items-center justify-center mt-28 '>



<div class="loader">
  <div class="red bar"></div>
  <div class="orange bar"></div>
  <div class="yellow bar"></div>
  <div class="green bar"></div>
  <div class="blue bar"></div>
  <div class="violet bar"></div>
</div>

{/* <div class="wrapper">
  <span class="letter letter1">L</span>
  <span class="letter letter2">o</span>
  <span class="letter letter3">a</span>
  <span class="letter letter4">d</span>
  <span class="letter letter5">i</span>
  <span class="letter letter6">n</span>
  <span class="letter letter7">g</span>
  <span class="letter letter8">.</span>
  <span class="letter letter9">.</span>
  <span class="letter letter10">.</span>
</div> */}

{/* <div class="loader">
  <svg viewBox="0 0 100 100" height="100px" width="100px">
    <defs>
      <linearGradient y2="0%" x2="100%" y1="0%" x1="0%" id="gradient1">
        <stop stop-color="#4f8ef7" offset="0%"></stop>
        <stop stop-color="#a663cc" offset="50%"></stop>
        <stop stop-color="#f74f6f" offset="100%"></stop>
      </linearGradient>
      <linearGradient y2="0%" x2="100%" y1="0%" x1="0%" id="gradient2">
        <stop stop-color="#f7b34f" offset="0%"></stop>
        <stop stop-color="#5ef7a5" offset="50%"></stop>
        <stop stop-color="#4f8ef7" offset="100%"></stop>
      </linearGradient>
    </defs>
    <circle
      stroke="url(#gradient1)"
      r="40"
      cy="50"
      cx="50"
      class="loader-circle circle-1"
    ></circle>
    <circle
      stroke="url(#gradient2)"
      r="30"
      cy="50"
      cx="50"
      class="loader-circle circle-2"
    ></circle>
  </svg>


</div> */}

</div> )}





{finalResponse.length > 0 && (

<div className='flex justify-center bg-base-300 p-10 mt-44 '>
<Markdown>{finalResponse}</Markdown>
</div>
 )} 


    {/* <div class="bubble ml-20">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
    </div>



   <div class="bubble ml-20 mt-12">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
    </div> */}

    


    </>
  )
}

export default App
