import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {

useEffect(() => {
  const getOllamaResponse = async () => {
      const response = await axios.post(import.meta.env.VITE_OLLAMA_API_URL, { model: "gemma2", prompt: "Please tell me a joke"})
      console.log(response)
  }
getOllamaResponse()
}, [])



  return (
    <>
     Ai project
    </>
  )
}

export default App
