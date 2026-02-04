import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export const useAuth = () => {
    const navigate = useNavigate()
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null')

    useEffect(() => {
        if (!currentUser) {
            navigate('/landing')
        }
    }, [currentUser, navigate])

    const logout = () => {
        localStorage.removeItem('currentUser')
        navigate('/landing')
    }

    return { currentUser, logout }
}
