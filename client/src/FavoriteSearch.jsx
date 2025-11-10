import { useState, useEffect } from "react"
import axios from "axios"
import { useParams } from "react-router"
import { useSelector, useDispatch } from "react-redux"
import { answerAll, answerCreate, updateFavorite, answerDelete } from "./redux/answerSlice.js"
import { IoHomeOutline } from "react-icons/io5"
import { Link } from "react-router"
import FavoriteButton from "./FavoriteButton.jsx"
import toast, { Toaster } from "react-hot-toast"

const FavoriteSearch = ({ answerId }) => {
    const dispatch = useDispatch()

    const { answers, answer } = useSelector((state) => state.answers)
    const [isFavorite, setIsFavorite] = useState(false)
    const [checkTrue, setCheckTrue] = useState(false)
    const [search, setSearch] = useState("")

    useEffect(() => {
        dispatch(answerAll())
    }, [])

    const handleClick = () => {
        setCheckTrue(!checkTrue)
        dispatch(updateFavorite({ id: answerId, favorite: true }))
    }

    const handleDelete = (id) => {
        console.log("handleDelete", id)

toast.success('Favorite deleted!', {
  icon: '💥',

  style: {
    border: '2px solid #ad46ff',
    padding: '12px',
    color: '#713200',
  }
});
        dispatch(answerDelete(id))
    }

    const toggleFavorite = () => {
        console.log("toggleFavorite")
        const favoriteStatus = !isFavorite
        dispatch(updateFavorite({ id: answerId, favorite: favoriteStatus }))
        setIsFavorite(favoriteStatus)
    }
  return (
<>
     <Toaster position='top-center' reverseOrder={false} />
     <div className='navbar bg-base-200 shadow-sm'>
                    <div className='flex-1'>
                        <h1 className='text-4xl words ml-40 text-purple-500 mark'>Saved Favorites</h1>
                    </div>
                    <div className='flex gap-2'>
                        <input
                            type='text'
                            placeholder='Search'
                            className='input input-bordered w-58'
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <div className='dropdown dropdown-end'>
                            <div className='tooltip tooltip-bottom' data-tip='Home'>
                                <Link to='/'>
                                    <a onClick={() => setShowHistory(false)} className='btn mr- ml-1 rounded-'>
                                        <IoHomeOutline />
                                    </a>
                                </Link>
                            </div>
                            <div className='tooltip tooltip-bottom' data-tip='Favorites'>
                                <Link to='/history'>
                                    <a onClick={() => setShowHistory(false)} className='btn mr-4 ml-1 rounded-'>
                                        Hsitory
                                    </a>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            <div className='answer  w-full text-center mt-10 p-4 h-[750px] overflow-y-auto pt-'>
     

                <div className='flex justify-between'>
                    <div></div>
                </div>

                <div className='overflow-x-auto'>
                    <table className='table'>
                        {/* head */}
                        <thead>
                            <tr>
                                <th>Prompt</th>
                                <th>Answer</th>
                                <th>Model</th>
                                <div className='tooltip tooltip-right' data-tip='Favorite'>
                                    <th>♥️</th>
                                </div>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {answers
                                .filter(
                                    (ans) =>
                                        ans.prompt.toLowerCase().includes(search) ||
                                        ans.model.toLowerCase().includes(search) ||
                                        ans.response.toLowerCase().includes(search))
                                .filter((ans) => ans.favorite === true)
                                .map((ans, index) => (
                                    <>
                                        <tr>
                                            <td>
                                                <div className='flex items-center gap-3'>
                                                    <div>
                                                        <div className='font-bold'>{ans.prompt}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{ans.response}</td>
                                            <td>{ans.model}</td>{" "}
                                            <th>
                                                <label>
                                                    {ans.favorite ? <span>♥️</span> : <FavoriteButton answerId={ans.id} />}

                                                    {/* <FavoriteButton  answerId={ans.id} /> */}
                                                </label>
                                            </th>
                                            <th>
                                                <button type='button' onClick={() => handleDelete(ans.id)} className='btn btn-ghost btn-xs mark'>
                                                    Delete
                                                </button>
                                            </th>
                                        </tr>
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


</>
  )
}

export default FavoriteSearch