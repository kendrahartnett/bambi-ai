import { useState, useEffect } from "react"
import { Routes, Route, useLocation } from "react-router"
import { useSelector, useDispatch } from "react-redux"
import { answerAll, answerCreate, updateFavorite, answerDelete } from "./redux/answerSlice.js"
import Homepage from "./Homepage.jsx"
import HistoryMap from "./HistoryMap.jsx"
import FavoriteSearch from "./assets/FavoriteSearch.jsx"
import "./App.css"




function App() {
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(answerAll())
    }, [])

    return (
        <>
            <Routes>
                <Route path='/' element={<Homepage />} />
                <Route path='/history' element={<HistoryMap />} />
                <Route path='/favorites' element={<FavoriteSearch />} />

            </Routes>
        </>
    )
}

export default App
