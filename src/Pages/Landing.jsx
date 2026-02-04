import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import landingBg from '../assets/Netflix collection of diverse genres.png'

function Landing() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [showSignInModal, setShowSignInModal] = useState(false)
    const [signInEmail, setSignInEmail] = useState('')
    const [signInPassword, setSignInPassword] = useState('')
    const [isSignUp, setIsSignUp] = useState(false)

    const handleGetStarted = (e) => {
        e.preventDefault()
        if (email) {
            const users = JSON.parse(localStorage.getItem('netflixUsers') || '[]')
            const existingUser = users.find(u => u.email === email)

            if (existingUser) {
                localStorage.setItem('currentUser', JSON.stringify(existingUser))
                navigate('/dashboard')
            } else {
                setSignInEmail(email)
                setIsSignUp(true)
                setShowSignInModal(true)
            }
        }
    }

    const handleSignIn = (e) => {
        e.preventDefault()
        const users = JSON.parse(localStorage.getItem('netflixUsers') || '[]')

        if (isSignUp) {
            const newUser = {
                email: signInEmail,
                password: signInPassword,
                createdAt: new Date().toISOString()
            }
            users.push(newUser)
            localStorage.setItem('netflixUsers', JSON.stringify(users))
            localStorage.setItem('currentUser', JSON.stringify(newUser))
            navigate('/dashboard')
        } else {
            const user = users.find(u => u.email === signInEmail && u.password === signInPassword)
            if (user) {
                localStorage.setItem('currentUser', JSON.stringify(user))
                navigate('/dashboard')
            } else {
                alert('Invalid email or password')
            }
        }
    }

    const openSignInModal = () => {
        setIsSignUp(false)
        setShowSignInModal(true)
    }

    return (
        <div className="relative w-full h-screen bg-black overflow-hidden">
            <div
                className="absolute inset-0 w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${landingBg})` }}
            >
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/90"></div>
            </div>
            <div className="relative z-10">
                <header className="flex items-center justify-between px-6 md:px-12 lg:px-16 py-4 md:py-6">
                    <div className="flex items-center">
                        <svg
                            viewBox="0 0 111 30"
                            className="w-20 md:w-28 lg:w-36 h-auto fill-[#e50914]"
                            aria-hidden="true"
                        >
                            <g>
                                <path d="M105.06233,14.2806261 L110.999156,30 C109.249227,29.7497422 107.500234,29.4366857 105.718437,29.1554972 L102.374168,20.4686475 L98.9371075,28.4375293 C97.2499766,28.1563408 95.5928391,28.061674 93.9057081,27.8432843 L99.9372012,14.0931671 L94.4680851,-5.68434189e-14 L99.5313525,-5.68434189e-14 L102.593495,7.87421502 L105.874965,-5.68434189e-14 L110.999156,-5.68434189e-14 L105.06233,14.2806261 Z M90.4686475,-5.68434189e-14 L85.8749649,-5.68434189e-14 L85.8749649,27.2499766 C87.3746368,27.3437061 88.9371075,27.4055675 90.4686475,27.5930265 L90.4686475,-5.68434189e-14 Z M81.9055207,26.93692 C77.7186241,26.6557316 73.5307901,26.4064111 69.250164,26.3117443 L69.250164,-5.68434189e-14 L73.9366389,-5.68434189e-14 L73.9366389,21.8745899 C76.6248008,21.9373887 79.3120255,22.1557784 81.9055207,22.2804387 L81.9055207,26.93692 Z M64.2496954,10.6561065 L64.2496954,15.3435186 L57.8442216,15.3435186 L57.8442216,25.9996251 L53.2186709,25.9996251 L53.2186709,-5.68434189e-14 L66.3436123,-5.68434189e-14 L66.3436123,4.68741213 L57.8442216,4.68741213 L57.8442216,10.6561065 L64.2496954,10.6561065 Z M45.3435186,4.68741213 L45.3435186,26.2498828 C43.7810479,26.2498828 42.1876465,26.2498828 40.6561065,26.3117443 L40.6561065,4.68741213 L35.8121661,4.68741213 L35.8121661,-5.68434189e-14 L50.2183897,-5.68434189e-14 L50.2183897,4.68741213 L45.3435186,4.68741213 Z M30.749836,15.5928391 C28.687787,15.5928391 26.2498828,15.5928391 24.4999531,15.6875059 L24.4999531,22.6562939 C27.2499766,22.4678976 30,22.2495079 32.7809542,22.1557784 L32.7809542,26.6557316 L19.812541,27.6876933 L19.812541,-5.68434189e-14 L32.7809542,-5.68434189e-14 L32.7809542,4.68741213 L24.4999531,4.68741213 L24.4999531,10.9991564 C26.3126816,10.9991564 29.0936358,10.9054269 30.749836,10.9054269 L30.749836,15.5928391 Z M4.78114163,12.9684132 L4.78114163,29.3429562 C3.09401069,29.5313525 1.59340144,29.7497422 0,30 L0,-5.68434189e-14 L4.4690224,-5.68434189e-14 L10.562377,17.0315868 L10.562377,-5.68434189e-14 L15.2497891,-5.68434189e-14 L15.2497891,28.061674 C13.5935889,28.3437998 11.906458,28.4375293 10.1246602,28.6868498 L4.78114163,12.9684132 Z"></path>
                            </g>
                        </svg>
                    </div>
                    <div className="flex items-center gap-3 md:gap-4">
                        <div className="relative ">
                            <select className="bg-black/50 text-white border border-white/40 rounded px-3 md:px-4 py-1 md:py-1.5 text-sm md:text-base appearance-none pr-8 cursor-pointer hover:border-white/60 transition-colors">
                                <option value="en">English</option>
                                <option value="hi">हिन्दी</option>
                            </select>
                            <svg className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-white pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                        <button
                            onClick={openSignInModal}
                            className="bg-[#e50914] hover:bg-[#c11119] text-white px-4 md:px-6 py-1 md:py-1.5 rounded text-sm md:text-base font-medium transition-colors">
                            Sign In
                        </button>
                    </div>
                </header>
                <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-6">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
                            Unlimited movies, TV<br className="hidden md:block" /> shows, and more.
                        </h1>
                        <p className="text-white text-lg md:text-2xl mb-4 md:mb-6">
                            Watch anywhere. Cancel anytime.
                        </p>
                        <div className="mt-6 md:mt-8">
                            <p className="text-white text-base md:text-xl mb-4">
                                Ready to watch? Enter your email to create or restart your membership.
                            </p>

                            <form onSubmit={handleGetStarted} className="flex flex-col md:flex-row gap-3 md:gap-2 max-w-2xl mx-auto">
                                <div className="flex-1 relative">
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Email address"
                                        className="w-full bg-black/50 border border-white/40 text-white px-4 py-3 md:py-4 rounded text-base md:text-lg placeholder-gray-400 focus:outline-none focus:border-white focus:bg-black/70 transition-all"
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="bg-[#e50914] hover:bg-[#c11119] text-white px-6 md:px-8 py-3 md:py-4 rounded text-lg md:text-xl font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                                >
                                    Get Started
                                    <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            {showSignInModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
                    <div className="bg-black/90 border border-white/20 rounded-lg p-8 md:p-12 w-full max-w-md mx-4 relative">
                        <button
                            onClick={() => setShowSignInModal(false)}
                            className="absolute top-4 right-4 text-white/60 hover:text-white text-2xl"
                        >
                            ×
                        </button>

                        <h2 className="text-white text-3xl font-bold mb-6">
                            {isSignUp ? 'Sign Up' : 'Sign In'}
                        </h2>

                        <form onSubmit={handleSignIn} className="space-y-4">
                            <div>
                                <input
                                    type="email"
                                    value={signInEmail}
                                    onChange={(e) => setSignInEmail(e.target.value)}
                                    placeholder="Email address"
                                    className="w-full bg-zinc-800 border border-white/30 text-white px-4 py-3 rounded focus:outline-none focus:border-white focus:bg-zinc-700 transition-all"
                                    required
                                />
                            </div>

                            <div>
                                <input
                                    type="password"
                                    value={signInPassword}
                                    onChange={(e) => setSignInPassword(e.target.value)}
                                    placeholder="Password"
                                    className="w-full bg-zinc-800 border border-white/30 text-white px-4 py-3 rounded focus:outline-none focus:border-white focus:bg-zinc-700 transition-all"
                                    required
                                    minLength={6}
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-[#e50914] hover:bg-[#c11119] text-white py-3 rounded font-semibold transition-colors"
                            >
                                {isSignUp ? 'Sign Up' : 'Sign In'}
                            </button>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-white/60">
                                {isSignUp ? 'Already have an account?' : 'New to Netflix?'}{' '}
                                <button
                                    onClick={() => setIsSignUp(!isSignUp)}
                                    className="text-white hover:underline"
                                >
                                    {isSignUp ? 'Sign in now' : 'Sign up now'}
                                </button>
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Landing