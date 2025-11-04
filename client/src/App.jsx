import { useState, useEffect } from "react"
import axios from "axios"
import { useParams } from "react-router"
import { useSelector, useDispatch } from "react-redux"
import { answerAll, answerCreate, updateFavorite, answerDelete } from "./redux/answerSlice.js"
import Markdown from "react-markdown"
import "./App.css"

function App() {
    const dispatch = useDispatch()

    const { id } = useParams()
    const answerStatus = useSelector((state) => state.answers.status)
    const createdAnswer = useSelector((state) => state.answers.answer)
    const loading = useSelector((state) => state.answers.loading)

    const { answers, answer } = useSelector((state) => state.answers)

    const modelOptions = ["gemma2", "mistral", "deepseek-r1", "gpt-oss"]

    const [showSuccess, setShowSuccess] = useState(false)
    const [answerForm, setAnswerForm] = useState({ model: "", prompt: "" })
    const [openFavUpdate, setOpenFavUpdate] = useState(false)
    const [favorited, setFavorited] = useState([])
    const [showHistory, setShowHistory] = useState(false)

    const [update, setUpdate] = useState({
        // model: answer.model,
        // prompt: answer.prompt,
        // response: answer.response,
        // favorite: answer.favorite
    })

    useEffect(() => {
        dispatch(answerAll())
    }, [])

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
    }

    const handleFavorite = (e, id) => {
        console.log("handleFavorite", e.target.checked, id, favorited)
        if (e.target.checked === true) {
            setFavorited((previous) => [...previous, id])
        } else {
            console.log("e.target.checked === false bruh")
            console.log(favorited.filter((c) => c != id))
            setFavorited(favorited.filter((c) => c != id))
        }
    }

    const handleSaveFav = () => {
        console.log("HandleSAVEfav")

        dispatch(updateFavorite(favorited))
    }

       const handleDelete = (id) => {
        console.log("handleDelete", id)

        dispatch(answerDelete(id))
    }

    return (
        <>
        <div class="tooltip tooltip-bottom" data-tip="View History">
            <img
                className='w-35 h-30 rounded mr-8 cursor-pointer'
                src={new URL("./assets/bambilogo.png", import.meta.url).href}
                onClick={() => setShowHistory(!showHistory)}
            /></div>

            <div className='flex items-center justify-center w-full -mt-'>
                <form onSubmit={handleSubmit} className='card bg-base-300 p-20 rounded-2xl'>
                    <div className='flex'>
                        <select className='select w-1/2 max-w-xs' onChange={(e) => setAnswerForm({ ...answerForm, model: e.target.value })}>
                            <option>Pick ai model</option>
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

                        <button type='submit' disabled={loading} className='btn btn-secondary mark'>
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
                <div className='flex justify-center bg-base-300 p-12 mt-30 h-[440px] overflow-y-auto'>
                    <div className='text-center text-lg m-1'>
                        <Markdown>{createdAnswer.buildAnswer.response}</Markdown>

                        <div className='flex justify-end'>
                            <div className='w-1/4 flex justify-between mt-12'>
                                <button className='cursor-pointer btn mt-4 mark' onClick={handleRefresh}>
                                    Ask Another ?
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {showHistory && (
                <div className='answer border-1 w-full text-center mt-34 p-4 h-[420px] overflow-y-auto'>

<div className="flex justify-between">
  <div></div>
                    <h1 className='text-4xl words text-purple-500 mark'>Search History</h1>
 <div class="tooltip tooltip-left" data-tip="Close">
                    <a onClick={() => setShowHistory(false)} className="btn mr-8">X</a></div></div>

                    <div className='overflow-x-auto'>
                        <table className='table'>
                            {/* head */}
                            <thead>
                                <tr>
                                    
                                    <th>Prompt</th>
                                    <th>Answer</th>
                                    <th>Model</th>
                                    <div class="tooltip tooltip-right" data-tip="Favorite">
                                    <th>♥️</th></div>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {answers.map((ans, index) => (
                                    <>
                                        
                                        <tr >
                                       
                                            <td>
                                                <div  className='flex items-center gap-3'>
                                                    <div>
                                                        <div className='font-bold'>{ans.prompt}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{ans.response}</td>
                                            <td>{ans.model}</td>     <th>
                                                <label>
                                                    <input type='checkbox' className='checkbox'  value={favorited}
                                        onClick={(e) => handleFavorite(e, ans.id)} />
                                                </label>
                                            </th>
                                            <th>
                                                <button type="button" onClick={handleDelete} className='btn btn-ghost btn-xs mark'>Delete</button>
                                            </th>
                                        </tr>

                                        {/* <div className='flex gap-2 ml-4'>
                                    <label>Save as Favorite</label>
                                    <input
                                        value={favorited}
                                        onClick={(e) => handleFavorite(e, ans.id)}
                                        type='checkbox'
                                        className=' border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-cyan-600 focus:border-cyan-600 block  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white focus:outline-cyan-600 sm:text-sm/6  dark:focus:ring-cyan-600'
                                    />
                                </div> */}

                                        {/* <button class='bookmarkBtn' onClick={() => handleSaveFav()}>
                                    <span class='IconContainer'>
                                        <svg viewBox='0 0 384 512' height='0.9em' class='icon'>
                                            <path d='M0 48V487.7C0 501.1 10.9 512 24.3 512c5 0 9.9-1.5 14-4.4L192 400 345.7 507.6c4.1 2.9 9 4.4 14 4.4c13.4 0 24.3-10.9 24.3-24.3V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48z'></path>
                                        </svg>
                                    </span>
                                    <p class='text'>Save</p>
                                </button> */}
                                    </>
                                ))}
                            </tbody>
                            {/* foot */}
                            <tfoot>
                                <tr>
                                    <th>Prompt</th>
                                    <th>Answer</th>
                                    <th>Model</th>
                                    <th>Favorite</th>
                                    <th></th>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>
            )}
        </>
    )
}

export default App
