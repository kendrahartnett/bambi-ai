import { useState, useEffect } from "react"
import { Routes, Route, useLocation } from "react-router"
import { useSelector, useDispatch } from "react-redux"
import { answerAll, answerCreate, updateFavorite, answerDelete } from "./redux/answerSlice.js"
import Homepage from "./Homepage.jsx"
import HistoryMap from "./HistoryMap.jsx"
import FavoriteSearch from "./FavoriteSearch.jsx"
import "./App.css"
import FullChatAi from "./FullChatAi.jsx"




function App() {
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(answerAll())
    }, [])

    return (
        <>
            <Routes>
                <Route path='/' element={<FullChatAi />} />
                <Route path='/history' element={<HistoryMap />} />
                <Route path='/favorites' element={<FavoriteSearch />} />
                <Route path='/bambi' element={<Homepage />} />


            </Routes>
        </>
    )
}

export default App
