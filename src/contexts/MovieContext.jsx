
import { createContext, useState, useEffect, useContext } from "react";

const MovieContext = createContext();

export const TakeMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({ children }) => {

    const [favorites, setFavorite] = useState([])

    useEffect(() => {
        const storedFav = localStorage.getItem("favorite");

        if (storedFav) {
            setFavorite(JSON.parse(storedFav));
        }


    }, [])

    useEffect(() => {
        localStorage.setItem("favorite", JSON.stringify(favorites));
    }, [favorites])

    const addToFavorite = (movie) => {

        setFavorite( prev => [...prev, movie])
    }

    const removeFromFavorite = (movieId) => {
        setFavorite(prev => prev.filter(movie => movie.id !== movieId))
    }
    const isInFavorite = (movieId) => {
        return favorites.some(movie => movie.id === movieId)
    }

    const value = {
        favorites,
        addToFavorite,
        removeFromFavorite,
        isInFavorite
    }

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>

}
