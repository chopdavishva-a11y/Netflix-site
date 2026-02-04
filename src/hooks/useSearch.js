import { useState, useCallback } from 'react'
import axios from 'axios'

export const useSearch = () => {
    const [searchResults, setSearchResults] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')

    const API_KEY = import.meta.env.VITE_TMDB_API_KEY

    const handleSearch = useCallback(async (query) => {
        setSearchQuery(query)

        if (!query.trim()) {
            setSearchResults([])
            setLoading(false)
            return
        }

        try {
            setLoading(true)
            setError(null)
            const response = await axios.get(
                `https://api.themoviedb.org/3/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
            )
            setSearchResults(response.data.results || [])
        } catch (err) {
            console.error('Search error:', err)
            setError(err.message)
            setSearchResults([])
        } finally {
            setLoading(false)
        }
    }, [API_KEY])

    const clearSearch = useCallback(() => {
        setSearchQuery('')
        setSearchResults([])
        setError(null)
    }, [])

    return {
        searchResults,
        loading,
        error,
        searchQuery,
        handleSearch,
        clearSearch
    }
}
