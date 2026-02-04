import { useState, useEffect } from 'react'
import axios from 'axios'

export const useTMDB = (endpoint) => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const API_KEY = import.meta.env.VITE_TMDB_API_KEY

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                const response = await axios.get(
                    `https://api.themoviedb.org/3${endpoint}?api_key=${API_KEY}`
                )
                setData(response.data.results || [])
                setError(null)
            } catch (err) {
                console.error('Error fetching data:', err)
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        if (endpoint) {
            fetchData()
        }
    }, [endpoint, API_KEY])

    return { data, loading, error }
}
