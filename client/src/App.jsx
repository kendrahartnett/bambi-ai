import { useState, useEffect } from "react"
import axios from "axios"
import { useSelector, useDispatch } from "react-redux"
import { answerAll, answerCreate } from "./redux/answerSlice.js"
// import { answerCreate } from "./redux/answerSlice"
import Markdown from "react-markdown"
import "./App.css"

function App() {
    const dispatch = useDispatch()

    const answerStatus = useSelector((state) => state.answers.status)
    const createdAnswer = useSelector((state) => state.answers.answer)
    const loading = useSelector((state) => state.answers.loading)

    const modelOptions = ["gemma2", "mistral", "deepseek-r1"]
    const [prompt, setPrompt] = useState("")
    const [finalResponse, setFinalResponse] = useState("")
    const [showSuccess, setShowSuccess] = useState(false)
    const [answerForm, setAnswerForm] = useState({ model: "", prompt: "" })
     const [refreshKey, setRefreshKey] = useState(0)


    const handleSubmit = async (e) => {
        e.preventDefault()
        console.log("handleSUBMIT")
        setShowSuccess(true)

        dispatch(answerCreate(answerForm))

        console.log("dispatchCREATE")
        // setAnswerForm()

        

        // setFinalResponse(response.data.buildAnswer.response)
        // setShowSuccess(false)
    }

      const handleRefresh = () => {
    window.location.reload()
  };

    return (
        <>

 <img className="w-35 h-30 rounded mr-8" src={new URL("./assets/bambilogo.png", import.meta.url).href}/>


            <div className='flex items-center justify-center w-full -mt-'>

              

                <form onSubmit={handleSubmit} className='card bg-base-300 p-20 rounded-2xl'>
                    <div className='flex'>
                        <select className='select w-1/2 max-w-xs' onChange={(e) => setAnswerForm({ ...answerForm, model: e.target.value })}>
                            <option >Pick ai model</option>
                            {modelOptions.map((option, index) => (
                                <>
                                    <option key={index} value={option}>
                                        {option}
                                    </option>
                                </>
                            ))}
                        </select>

                        <input
                            type='text'
                            className='input input-bordered input-primary w-[800px] max-w-xs'
                            value={answerForm.prompt}
                            onChange={(e) => setAnswerForm({ ...answerForm, prompt: e.target.value })}
                            id='prompt'
                            required
                        />

                        <button type='submit' disabled={loading} className='btn btn-secondary'>
                            Ask bambi
                        </button>
                    </div>
                </form>
            </div>

            {answerStatus === "loading" && (
                <div className='flex flex-col items-center justify-center mt-28'>
                    <div className='loader'>
                        <div className='red bar'></div>
                        <div className='orange bar'></div>
                        <div className='yellow bar'></div>
                        <div className='green bar'></div>
                        <div className='blue bar'></div>
                        <div className='violet bar'></div>
                    </div>
                </div>
            )}

            {answerStatus === "succeeded" && (
                <div className='flex justify-center bg-base-300 p-12 mt-38  overflow-y-auto'>
                    <div className='text-center text-lg m-12'>
                        <Markdown>{createdAnswer.buildAnswer.response}</Markdown>

                         <button className="cursor-pointer btn mt-4" onClick={handleRefresh}>Ask Another ?</button>
                    </div>
                </div>
            )}
        </>
    )
}

export default App
