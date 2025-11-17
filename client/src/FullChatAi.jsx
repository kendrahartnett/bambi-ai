import { useState, useEffect, useRef } from "react"
import { Link } from "react-router"
import axios from "axios"
import { useSelector, useDispatch } from "react-redux"
import { answerAll, answerCreate} from "./redux/answerSlice.js"
import Markdown from "react-markdown"
import { IoCopyOutline } from "react-icons/io5"
import toast, { Toaster } from "react-hot-toast"

const FullChatAi = () => {
    const dispatch = useDispatch()

    const answerStatus = useSelector((state) => state.answers.status)
    const createdAnswer = useSelector((state) => state.answers.answer)
    const loading = useSelector((state) => state.answers.loading)
    const { answers } = useSelector((state) => state.answers)

    const makeAnswer = createdAnswer.buildAnswer

       const limitedAnswers = answers.slice(-20)

    const [text, setText] = useState(JSON.stringify(makeAnswer))
      const [content, setContent] = useState('');
  const [file, setFile] = useState(null);

    const chatContainer = document.getElementById("chat-container")
    const modelOptions = ["gemma2", "mistral", "deepseek-r1", "gpt-oss"]

    const [showSuccess, setShowSuccess] = useState(false)
    const [answerForm, setAnswerForm] = useState({ model: "", prompt: "" })
    const notify = () => toast("Here is your toast.")
    const chatContainerRef = useRef(null)
    const loaderContainerRef = useRef(null)

    useEffect(() => {
        dispatch(answerAll())
    }, [])

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
        }
    }, [])

  const scrollToRecentMessage = () => {
    const recentMessage = document.getElementById("message")
    if (recentMessage) {
      recentMessage.scrollIntoView({ behavior: "smooth" })
    }
  }
   


    const handleSubmit = async (e) => {
        e.preventDefault()
        console.log("handleSUBMIT")


        setShowSuccess(true)

         scrollToRecentMessage()

        dispatch(answerCreate(answerForm))     


         scrollToRecentMessage()

        setAnswerForm({ model: "", prompt: "" })
    }

    const handleRefresh = () => {
        window.location.reload()
        chatContainer.scrollTop = chatContainer.scrollHeight
        autoScrollToBottom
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
            <div className='navbar bg-base-200 shadow-sm -mt-2'>
                <div className='flex-1'>
                    <div className='flex'>
                        <Link to='/bambi'>
                            <img
                                className='w-14 rounded mr-3 ml-1 cursor-pointer'
                                src={new URL("./assets/bambilogo.png", import.meta.url).href}
                            />
                        </Link>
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




            {/* <!-- Content --> */}
            <div class='relative'>
 
                <div class='max-w-4xl px-4 py-1 mx-auto'>
          
                    <div class='text-center'>
                        <div class='mb-4 flex justify-center items-center'>
                      
                            <div class='ms-2'></div>
                        </div>

                        <h1 className='text-5xl'>
                            {" "}
                            Welcome to <span className='mark text-purple-500'>Bambi</span>.
                        </h1>
                        <p class='mt-3 text-gray-600'>Your AI-powered copilot for the web</p>
                    </div>
                

                    <div id='chat-container' ref={chatContainerRef} className='h-[50vh] overflow-y-auto mt-8 -ml- bg-base- rounded '>
                        <ul class='mt-16 space-y-5 '>
                            {limitedAnswers.map((ans, index) => 
                            index !== limitedAnswers.length - 1 &&
                              (
                                <>
                                    <li class='max-w-2xl ms-auto flex justify-end gap-x-2 sm:gap-x-4 '>
                                        <div class='grow text-end space-y-3'>
                                            {/* <!-- Card --> */}
                                            <div class='inline-block bg-purple-600 rounded-lg p-4 shadow-2xs'>
                                                <p class='text-sm text-white'>{ans.prompt}</p>
                                            </div>
                                            {/* <!-- End Card --> */}
                                        </div>

                                        <span class='shrink-0 inline-flex items-center justify-center size-9.5 rounded-full bg-gray-600'>
                                            <span class='text-sm font-medium text-white'>You</span>
                                        </span>
                                    </li>
                                    <li class='flex gap-x-2 sm:gap-x-4'>
                                        <img
                                            className='shrink-0 size-10 rounded-full'
                                            src={new URL("./assets/bambilogo.png", import.meta.url).href}
                                        />

                                        {/* <!-- Card --> */}
                                        <div class='inline-block bg-white border border-gray-200 rounded-lg p-4 space-y-3 dark:bg-neutral-900 dark:border-neutral-700'>
                                            <h2 class='font-medium text-gray-800 dark:text-white'>{ans.model}</h2>
                                            <div class='space-y-1.5 mb-1.5 text-sm text-gray-800'>
                                                <Markdown>{ans.response}</Markdown>
                                            </div>
                                        </div>
                                        {/* <!-- End Card --> */}
                                    </li>
                                </>
                            ))}
                        </ul>

                        <ul id="message" class='mt-16 space-y-5 '>
                            {answerStatus === "succeeded" && (
                                <>
                                    <li class='max-w-2xl ms-auto flex justify-end gap-x-2 sm:gap-x-4 '>
                                        <div class='grow text-end space-y-3'>
                                            <div class='inline-block bg-purple-600 rounded-lg p-4 shadow-2xs'>
                                                <p class='text-sm text-white'>{makeAnswer.prompt}</p>
                                            </div>
                                        </div>

                                        <span class='shrink-0 inline-flex items-center justify-center size-9.5 rounded-full bg-gray-600'>
                                            <span class='text-sm font-medium text-white'>You</span>
                                        </span>
                                    </li>

                                    <li class='flex gap-x-2 sm:gap-x-4 mb-8'>
                                        <img
                                            className='shrink-0 size-10 rounded-full'
                                            src={new URL("./assets/bambilogo.png", import.meta.url).href}
                                        />
                                        <div class='grow max-w-[90%] md:max-w-2xl w-full space-y-3 '>
                                            {/* <!-- Card --> */}
                                            <div class='inline-block bg-white border border-gray-200 rounded-lg p-4 space-y-3 dark:bg-neutral-900 dark:border-neutral-700'>
                                                <h2 class='font-medium text-gray-800 dark:text-white'>{makeAnswer.model}</h2>
                                                <div className='text-center m-1 mb-1.5 text-sm text-gray-800' value={text}>
                                                    <Markdown id='response-text'>{makeAnswer.response}</Markdown>
                                                </div>
                                            </div>

                                            <div>
                                                <div class='sm:flex sm:justify-between'>
                                                    <div>
                                                        <div class='inline-flex border border-gray-200 rounded-full p-0.5 dark:border-neutral-700'>
                                                            <button
                                                                type='button'
                                                                class='inline-flex cursor-pointer shrink-0 justify-center items-center size-8 rounded-full text-gray-500 hover:bg-blue-100 hover:text-blue-800 focus:z-10 focus:outline-hidden focus:bg-blue-100 focus:text-blue-800 dark:text-neutral-500 dark:hover:bg-blue-900 dark:hover:text-blue-200 dark:focus:bg-blue-900 dark:focus:text-blue-200'
                                                            >
                                                                <svg
                                                                    class='shrink-0 size-4'
                                                                    xmlns='http://www.w3.org/2000/svg'
                                                                    width='24'
                                                                    height='24'
                                                                    viewBox='0 0 24 24'
                                                                    fill='none'
                                                                    stroke='currentColor'
                                                                    stroke-width='2'
                                                                    stroke-linecap='round'
                                                                    stroke-linejoin='round'
                                                                >
                                                                    <path d='M7 10v12' />
                                                                    <path d='M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z' />
                                                                </svg>
                                                            </button>
                                                            <button
                                                                type='button'
                                                                class='inline-flex cursor-pointer shrink-0 justify-center items-center size-8 rounded-full text-gray-500 hover:bg-blue-100 hover:text-blue-800 focus:z-10 focus:outline-hidden focus:bg-blue-100 focus:text-blue-800 dark:text-neutral-500 dark:hover:bg-blue-900 dark:hover:text-blue-200 dark:focus:bg-blue-900 dark:focus:text-blue-200'
                                                            >
                                                                <svg
                                                                    class='shrink-0 size-4'
                                                                    xmlns='http://www.w3.org/2000/svg'
                                                                    width='24'
                                                                    height='24'
                                                                    viewBox='0 0 24 24'
                                                                    fill='none'
                                                                    stroke='currentColor'
                                                                    stroke-width='2'
                                                                    stroke-linecap='round'
                                                                    stroke-linejoin='round'
                                                                >
                                                                    <path d='M17 14V2' />
                                                                    <path d='M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22h0a3.13 3.13 0 0 1-3-3.88Z' />
                                                                </svg>
                                                            </button>
                                                        </div>
                                                        <button
                                                            type='button'
                                                            onClick={handleCopyClick}
                                                            class='py-2 px-3 cursor-pointer inline-flex items-center gap-x-2 text-sm rounded-full border border-transparent text-gray-500 hover:bg-gray-50 focus:outline-hidden focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none dark:text-neutral-400 dark:hover:bg-neutral-800 dark:focus:bg-neutral-800'
                                                        >
                                                            <IoCopyOutline className='mt- cursor-pointer' />
                                                            Copy
                                                        </button>
                                                        <button
                                                            type='button'
                                                            class='py-2 px-3 inline-flex cursor-pointer items-center gap-x-2 text-sm rounded-full border border-transparent text-gray-500 hover:bg-gray-50 focus:outline-hidden focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none dark:text-neutral-400 dark:hover:bg-neutral-800 dark:focus:bg-neutral-800'
                                                        >
                                                            <svg
                                                                class='shrink-0 size-4'
                                                                xmlns='http://www.w3.org/2000/svg'
                                                                width='24'
                                                                height='24'
                                                                viewBox='0 0 24 24'
                                                                fill='none'
                                                                stroke='currentColor'
                                                                stroke-width='2'
                                                                stroke-linecap='round'
                                                                stroke-linejoin='round'
                                                            >
                                                                <circle cx='18' cy='5' r='3' />
                                                                <circle cx='6' cy='12' r='3' />
                                                                <circle cx='18' cy='19' r='3' />
                                                                <line x1='8.59' x2='15.42' y1='13.51' y2='17.49' />
                                                                <line x1='15.41' x2='8.59' y1='6.51' y2='10.49' />
                                                            </svg>
                                                            Share
                                                        </button>
                                                    </div>

                                                    <div class='mt-1 sm:mt-0'>
                                                        <button
                                                            onClick={handleRefresh}
                                                            type='button'
                                                            class='py-2 px-3 cursor-pointer inline-flex items-center gap-x-2 text-sm rounded-full border border-transparent text-gray-500 hover:bg-gray-50 focus:outline-hidden focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none dark:text-neutral-400 dark:hover:bg-neutral-800 dark:focus:bg-neutral-800'
                                                        >
                                                            <svg
                                                                class='shrink-0 size-4'
                                                                xmlns='http://www.w3.org/2000/svg'
                                                                width='24'
                                                                height='24'
                                                                viewBox='0 0 24 24'
                                                                fill='none'
                                                                stroke='currentColor'
                                                                stroke-width='2'
                                                                stroke-linecap='round'
                                                                stroke-linejoin='round'
                                                            >
                                                                <path d='M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8' />
                                                                <path d='M21 3v5h-5' />
                                                            </svg>
                                                            New question
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* <!-- End Button Group --> */}
                                        </div>
                                    </li>
                                </>
                            )}
                        </ul>

                        {/* <div  id="loaderDiv" ref={chatContainerRef}></div> */}
                    </div>
                </div>


                        {answerStatus === "loading" && (
                            <div
                              id="loaderDiv" ref={loaderContainerRef}
                                className='flex flex-col items-center justify-center -mt-13'
                            >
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
                <div className='sticky bottom-0 z-10 mx-auto flex justify-center mt-4 ml-5'>
                    <form onSubmit={handleSubmit} className='card '>
                        <div class='max-w-6xl mx-auto sticky bottom-0 z-10 pt-2 pb-4 '>
                            {/* <!-- Textarea --> */}
                            <div class='max-w-4xl mx-auto px-4 sm:px-6 lg:px-0'>
                                <div class='flex justify-between items-center mb-3'>
                                    <button
                                        type='button'
                                        onClick={handleRefresh}
                                        class='inline-flex cursor-pointer justify-center items-center gap-x-2 rounded-lg font-medium text-gray-200 hover:text-purple-600 focus:outline-hidden focus:text-blue-600 text-xs sm:text-sm dark:text-neutral-200 dark:hover:text-blue-500 dark:focus:text-blue-500'
                                    >
                                        <svg
                                            class='shrink-0 size-4'
                                            xmlns='http://www.w3.org/2000/svg'
                                            width='24'
                                            height='24'
                                            viewBox='0 0 24 24'
                                            fill='none'
                                            stroke='currentColor'
                                            stroke-width='2'
                                            stroke-linecap='round'
                                            stroke-linejoin='round'
                                        >
                                            <path d='M5 12h14' />
                                            <path d='M12 5v14' />
                                        </svg>
                                        New chat
                                    </button>

                                    <button
                                        onClick={handleRefresh}
                                        type='button'
                                        class='py-1.5 px-2 cursor-pointer inline-flex items-center gap-x-2 text-xs font-medium rounded-lg border  btn text-gray-400 shadow-2xs hover:bg-base-300 focus:outline-hidden focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-white dark:hover:bg-neutral-800 dark:focus:bg-neutral-800'
                                    >
                                        <svg
                                            class='size-3'
                                            xmlns='http://www.w3.org/2000/svg'
                                            width='16'
                                            height='16'
                                            fill='currentColor'
                                            viewBox='0 0 16 16'
                                        >
                                            <path d='M5 3.5h6A1.5 1.5 0 0 1 12.5 5v6a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 11V5A1.5 1.5 0 0 1 5 3.5z' />
                                        </svg>
                                        Stop generating
                                    </button>
                                </div>

                                {/* <!-- Input --> */}
                                <div class='relative'>
                                    <textarea
                                        value={answerForm.prompt}
                                        placeholder='Ask me anything...'
                                        onChange={(e) => setAnswerForm({ ...answerForm, prompt: e.target.value })}
                                        class='p-3 textarea textarea-primary block w-[600px]   rounded-lg'
                                    ></textarea>

                                    {/* <!-- Toolbar --> */}
                                    <div class='absolute bottom-px inset-x-px p- rounded-b-lg bg-base-100 dark:bg-neutral-900'>
                                        <div class='flex flex-wrap justify-between items-center gap-2'>
                                            {/* <!-- Button Group --> */}
                                            <div class='flex items-center'>
                                                {/* <!-- Mic Button --> */}
                                                <button
                                                    type='button'
                                                    class='inline-flex shrink-0 justify-center items-center size-8 rounded-lg text-gray-500 hover:bg-gray-100 focus:z-10 focus:outline-hidden focus:bg-gray-100 dark:text-neutral-500 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700'
                                                >
                                                    <svg
                                                        class='shrink-0 size-4'
                                                        xmlns='http://www.w3.org/2000/svg'
                                                        width='24'
                                                        height='24'
                                                        viewBox='0 0 24 24'
                                                        fill='none'
                                                        stroke='currentColor'
                                                        stroke-width='2'
                                                        stroke-linecap='round'
                                                        stroke-linejoin='round'
                                                    >
                                                        <rect width='18' height='18' x='3' y='3' rx='2' />
                                                        <line x1='9' x2='15' y1='15' y2='9' />
                                                    </svg>
                                                </button>

                                                <button
                                                    type='button'
                                                    class='inline-flex shrink-0 justify-center items-center size-8 rounded-lg text-gray-500 hover:bg-gray-100 focus:z-10 focus:outline-hidden focus:bg-gray-100 dark:text-neutral-500 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700'
                                                >
                                                    <svg
                                                        class='shrink-0 size-4'
                                                        xmlns='http://www.w3.org/2000/svg'
                                                        width='24'
                                                        height='24'
                                                        viewBox='0 0 24 24'
                                                        fill='none'
                                                        stroke='currentColor'
                                                        stroke-width='2'
                                                        stroke-linecap='round'
                                                        stroke-linejoin='round'
                                                    >
                                                        <path d='m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48' />
                                                    </svg>
                                                </button>
                                                {/* <!-- End Attach Button --> */}
                                            </div>
                                            {/* <!-- End Button Group --> */}

                                            {/* <!-- Button Group --> */}
                                            <div class='flex items-center gap-x-1'>
                                                {/* <!-- Mic Button --> */}
                                                <select
                                                    className='select w-full max-w-xs'
                                                    onChange={(e) => setAnswerForm({ ...answerForm, model: e.target.value })}
                                                >
                                                    <option>Pick ai model</option>
                                                    {modelOptions.map((option, index) => (
                                                        <>
                                                            <option key={index} value={option}>
                                                                {option}
                                                            </option>
                                                        </>
                                                    ))}
                                                </select>
                                                {/* <!-- End Mic Button --> */}

                                                {/* <!-- Send Button --> */}
                                                <button
                                                    type='submit'
                                                    class='buttonb inline-flex btn btn-primary cursor-pointer shrink-0 justify-center items-center mark  rounded-lg  focus:z-10'
                                                    // disabled={true}

                                                >
                                                    Ask Bambi
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default FullChatAi
