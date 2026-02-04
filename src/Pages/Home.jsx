import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import netflixLogo from '../assets/logo-netflix.png'
function Home() {
    const navigate = useNavigate();
    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/Landing')
        }, 3000)
        return () => clearTimeout(timer)
    }, [navigate])
    return (
        <>
            <div className="w-full min-h-screen bg-black flex items-center justify-center">
                <img src={netflixLogo} alt="Netflix Logo"
                    className="w-[95%] sm:w-[85%] md:w-[70%] lg:w-[55%] xl:w-[45%]
                max-w-[1000px] object-contain animate-logo" />
            </div>
        </>
    )
}

export default Home
