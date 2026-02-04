import React, { useState } from 'react'
import Header from '../components/Header'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import DetailModal from '../components/DetailModal'
import SearchModal from '../components/SearchModal'
import { useAuth, useScroll, useTMDB } from '../hooks'

function Movies() {
    const { currentUser, logout } = useAuth()
    const scrolled = useScroll(50)
    const { data: movies, loading, error } = useTMDB('/trending/movie/day')

    const [selectedItem, setSelectedItem] = useState(null)
    const [showSearch, setShowSearch] = useState(false)

    const handleItemClick = (movie) => {
        setSelectedItem({ ...movie, media_type: 'movie' })
    }

    const handleSearchSelect = (item) => {
        setSelectedItem(item)
    }

    if (!currentUser) return null

    return (
        <div className="min-h-screen bg-black text-white">
            <Header
                scrolled={scrolled}
                currentPage="movies"
                currentUser={currentUser}
                onLogout={logout}
                onSearchClick={() => setShowSearch(true)}
            />

            {/* Main Content */}
            <div className="pt-24 px-4 md:px-12 pb-12">
                <h1 className="text-3xl md:text-4xl font-bold mb-8">Movies</h1>

                {error ? (
                    <ErrorMessage message="Failed to load movies" />
                ) : loading ? (
                    <LoadingSpinner message="Loading movies..." />
                ) : movies.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-400 text-lg">No movies found.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
                        {movies.map((movie) => (
                            <div
                                key={movie.id}
                                onClick={() => handleItemClick(movie)}
                                className="group cursor-pointer"
                            >
                                <div className="relative aspect-[2/3] rounded overflow-hidden bg-gray-800">
                                    {movie.poster_path ? (
                                        <img
                                            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                            alt={movie.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900">
                                            <svg className="w-16 h-16 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                                            </svg>
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300"></div>
                                </div>
                                <div className="mt-2">
                                    <h3 className="text-sm font-medium line-clamp-1">{movie.title}</h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-xs text-gray-400">
                                            {movie.release_date?.split('-')[0] || 'N/A'}
                                        </span>
                                        <span className="text-xs text-yellow-500 flex items-center gap-1">
                                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                            {movie.vote_average?.toFixed(1)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Modals */}
            <DetailModal
                itemId={selectedItem?.id}
                mediaType={selectedItem?.media_type}
                onClose={() => setSelectedItem(null)}
            />
            <SearchModal
                isOpen={showSearch}
                onClose={() => setShowSearch(false)}
                onSelectItem={handleSearchSelect}
            />
        </div>
    )
}

export default Movies
