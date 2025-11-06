// src/components/FavoriteButton.js
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { updateFavorite, answerAll } from "./redux/answerSlice.js"

const FavoriteButton = ({ answerId }) => {
 const dispatch = useDispatch()
   const answers = useSelector((state) => state.answers);
  // const { answers, answer } = useSelector((state) => state.answers)
  const [ checkTrue, setCheckTrue ] = useState(false)
   

    useEffect(() => {
        dispatch(answerAll())
        // console.log(answers)
    }, [])

  

const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = () => {
    console.log("kjashfkajbsdfkjahg")
    const favoriteStatus = !isFavorite;
    dispatch(updateFavorite({ id: answerId, favorite: favoriteStatus }));
    setIsFavorite(favoriteStatus);
  };


    const handleClick = () => {
      setCheckTrue(true)
        dispatch(updateFavorite({ id: answerId, favorite: true }))
       
    }

    return (
        <>

   {/* <button onClick={toggleFavorite}>
      {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
    </button> */}

  {/* <input type='checkbox' checked={isFavorite ? "checked" : ""} className='checkbox' onChange={toggleFavorite}  /> */}

      <input
      type='checkbox'
      // checked={answers.find(answer => answer.id === answerId)?.favorite || false} 
       checked={isFavorite ? "checked" : ""}
      onChange={toggleFavorite}
      className='checkbox'
    />

          
        </>
    )
}

export default FavoriteButton
