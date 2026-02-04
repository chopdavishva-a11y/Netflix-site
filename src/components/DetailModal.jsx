import React, { useEffect, useState } from 'react'
import axios from 'axios'
import LoadingSpinner from './LoadingSpinner'

function DetailModal({ itemId, mediaType, onClose }) {
    const [details, setDetails] = useState(null)
    const [loading, setLoading] = useState(true)
    const API_KEY = import.meta.env.VITE_TMDB_API_KEY

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const response = await axios.get(
                    `https://api.themoviedb.org/3/${mediaType}/${itemId}?api_key=${API_KEY}&append_to_response=videos,credits`
                )
                setDetails(response.data)
                setLoading(false)
            } catch (error) {
                console.error('Error fetching details:', error)
                setLoading(false)
            }
        }

        if (itemId) {
            fetchDetails()
        }
    }, [itemId, mediaType, API_KEY])

    if (!itemId) return null

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose()
        }
    }

    return (
        <div
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={handleBackdropClick}
        >
            <div className="bg-[#141414] rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 w-8 h-8 sm:w-10 sm:h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors"
                >
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {loading ? (
                    <div className="py-20">
                        <LoadingSpinner message="Loading details..." />
                    </div>
                ) : details ? (
                    <>
                        {/* Backdrop Image */}
                        <div className="relative h-[250px] sm:h-[300px] md:h-[400px]">
                            {details.backdrop_path ? (
                                <img
                                    src={`https://image.tmdb.org/t/p/original${details.backdrop_path}`}
                                    alt={details.title || details.name}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900"></div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/50 to-transparent"></div>

                            {/* Title and Info Overlay */}
                            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">
                                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4">{details.title || details.name}</h2>
                                <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm">
                                    <span className="text-green-500 font-semibold">
                                        {Math.round(details.vote_average * 10)}% Match
                                    </span>
                                    <span>{details.release_date?.split('-')[0] || details.first_air_date?.split('-')[0]}</span>
                                    {details.runtime && <span>{details.runtime} min</span>}
                                    {details.number_of_seasons && <span>{details.number_of_seasons} Season{details.number_of_seasons > 1 ? 's' : ''}</span>}
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-4 sm:p-6 md:p-8">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                                {/* Main Content */}
                                <div className="md:col-span-2 space-y-4 sm:space-y-6">
                                    <p className="text-sm sm:text-base md:text-lg leading-relaxed">{details.overview}</p>

                                    {/* Cast */}
                                    {details.credits?.cast && details.credits.cast.length > 0 && (
                                        <div>
                                            <h3 className="text-sm text-gray-400 mb-2">Cast:</h3>
                                            <p className="text-sm">
                                                {details.credits.cast.slice(0, 5).map(actor => actor.name).join(', ')}
                                            </p>
                                        </div>
                                    )}

                                    {/* Genres */}
                                    {details.genres && details.genres.length > 0 && (
                                        <div>
                                            <h3 className="text-sm text-gray-400 mb-2">Genres:</h3>
                                            <div className="flex flex-wrap gap-2">
                                                {details.genres.map(genre => (
                                                    <span key={genre.id} className="px-3 py-1 bg-gray-800 rounded-full text-sm">
                                                        {genre.name}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Sidebar */}
                                <div className="space-y-4 text-sm">
                                    {details.status && (
                                        <div>
                                            <span className="text-gray-400">Status: </span>
                                            <span>{details.status}</span>
                                        </div>
                                    )}
                                    {details.original_language && (
                                        <div>
                                            <span className="text-gray-400">Language: </span>
                                            <span>{details.original_language.toUpperCase()}</span>
                                        </div>
                                    )}
                                    {details.vote_count && (
                                        <div>
                                            <span className="text-gray-400">Votes: </span>
                                            <span>{details.vote_count.toLocaleString()}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="p-8 text-center">
                        <p className="text-gray-400">Failed to load details</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default DetailModal
