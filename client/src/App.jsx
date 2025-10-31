import { useState, useEffect } from "react"
import axios from "axios"
import Markdown from "react-markdown"
import "./App.css"

function App() {
    const [prompt, setPrompt] = useState("")
    const [finalResponse, setFinalResponse] = useState("")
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
        const response = await axios.post(import.meta.env.VITE_OLLAMA_API_URL, { model: Aimodel, prompt: prompt })
        console.log(response, "MODEL", Aimodel)
        let responseText = ""
        const responseLines = response.data.split("\n")
        for (const d of responseLines) {
            try {
                const obj = JSON.parse(d)
                responseText += obj.response
                // console.log(obj)
            } catch (err) {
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
            <div className='flex items-center justify-center w-full mt-28'>
                <form onSubmit={handleSubmit} className='card bg-base-300 p-20 rounded-2xl'>
                    <div className='flex'>
                        <select className='select w-1/2 max-w-xs' onChange={(e) => handleModel(e.target.value)}>
                            <option>Pick ai model</option>
                            <option value='gemma2'>Gemma2</option>
                            <option value='gpt-oss'>GPT-oss</option>

                            <option value='mistral'>Mistral</option>
                            <option value='deepseek-r1'>Deepseek</option>
                        </select>

                        <input
                            type='text'
                            className='input input-bordered input-primary w-[800px] max-w-xs'
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            id='prompt'
                            required
                        />

                        <button type='submit' className='btn btn-secondary'>
                            Ask bambi
                        </button>
                    </div>
                </form>
            </div>

            {showSuccess && (
                <div className='flex flex-col items-center justify-center mt-28'>
                    <div class='loader'>
                        <div class='red bar'></div>
                        <div class='orange bar'></div>
                        <div class='yellow bar'></div>
                        <div class='green bar'></div>
                        <div class='blue bar'></div>
                        <div class='violet bar'></div>
                    </div>
                </div>
            )}

            {finalResponse.length > 0 && (
                <div className='flex justify-center bg-base-300 p-12 mt-38  overflow-y-auto'>

              
                  <div className="text-center text-lg m-12">   
                
                    <Markdown>{finalResponse}</Markdown>
                    </div>
                </div>
            )} 
        </>
    )
}

export default App
