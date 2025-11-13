import { useState, useEffect } from "react"
import { Link } from "react-router"
import { useParams } from "react-router"
import { useSelector, useDispatch } from "react-redux"
import { answerAll, answerCreate, updateFavorite, answerDelete } from "./redux/answerSlice.js"
import Markdown from "react-markdown"
import { IoCopyOutline } from "react-icons/io5"
import toast, { Toaster } from "react-hot-toast"

const Homepage = ({ answerId }) => {
    const dispatch = useDispatch()

    const answerStatus = useSelector((state) => state.answers.status)
    const createdAnswer = useSelector((state) => state.answers.answer)
    const loading = useSelector((state) => state.answers.loading)

    const makeAnswer = createdAnswer.buildAnswer

    const [text, setText] = useState(JSON.stringify(makeAnswer))

    
    const modelOptions = ["gemma2", "mistral", "deepseek-r1", "gpt-oss"]

    const [showSuccess, setShowSuccess] = useState(false)
    const [answerForm, setAnswerForm] = useState({ model: "", prompt: "" })
    const notify = () => toast("Here is your toast.")

    useEffect(() => {
        dispatch(answerAll())
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()
        console.log("handleSUBMIT")
        setShowSuccess(true)

        dispatch(answerCreate(answerForm))
    }

    const handleRefresh = () => {
        window.location.reload()
    }

    const handleCopyClick = () => {
        const textToCopy = makeAnswer?.response 
        if (textToCopy) {
            navigator.clipboard.writeText(textToCopy).then(() => {
                console.log(textToCopy)
                toast.success("Text copied!")
            })
        } else {
            console.error("Text to copy is undefined")
            toast.error("Failed to copy text") 
        }
    }

    return (
        <>
            <Toaster position='top-center' reverseOrder={false} />
            <div className='navbar bg-base-200 shadow-sm'>
                <div className='flex-1'>
                    <div className='flex'>
                        <Link to="/">
                        <img
                            className='w-14 rounded mr-3 ml-1 cursor-pointer'
                            src={new URL("./assets/bambilogo.png", import.meta.url).href}
                        /></Link>
                        <h1 className='text-2xl words mt-2 text-purple-00 mark'>Bambi-AI</h1>
                    </div>
                </div>
                <div className='flex gap-2'>
                    <div className='dropdown dropdown-end'>
                        <div className='tooltip tooltip-bottom' data-tip='View History'>
                            <Link to='/history'>
                                <a className='btn mr- ml-1 rounded-'>History</a>
                            </Link>
                        </div>
                        <div className='tooltip tooltip-bottom' data-tip='Favorites'>
                            <Link to='/favorites'>
                                <a className='btn mr-4 ml-1 rounded-'>❤️ Favs</a>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className='tooltip tooltip-bottom' data-tip='View History'>
                <Link to='/history'></Link>
            </div>
<div  className='flex items-center justify-center w-full mt-'>
    
    <h1 className="text-5xl"> Welcome to <span className="mark text-purple-500">Bambi</span>.</h1>

   
</div>

<h2 className='flex items-center justify-center w-full mt-1' > Your AI-powered copilot for the web.</h2>
            <div className='flex items-center justify-center w-full mt-18'>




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
                            placeholder="Ask me anything..."
                            onChange={(e) => setAnswerForm({ ...answerForm, prompt: e.target.value })}
                            id='prompt'
                            required
                        />

                        <button type='submit' disabled={loading} className='btn btn-primary buttonb mark'>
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
                <div className='flex justify-center bg-base-300 p-12 mt-28 h-[34vh] overflow-y-auto'>
                    <div className='text-center text-lg m-1' value={text}>
                        <Markdown id='response-text'>{makeAnswer.response}</Markdown>

                        <div className='flex justify-between'>
                            <div className='tooltip tooltip-right' data-tip='Copy'>
                                <IoCopyOutline onClick={handleCopyClick} className='mt-4 cursor-pointer' />
                            </div>

                            <div className='mt-12'>
                                <button className='cursor-pointer buttonb btn mt-4 mark' onClick={handleRefresh}>
                                    Ask Another ?
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Homepage
