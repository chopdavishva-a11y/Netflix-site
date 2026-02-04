import React, { useState } from 'react'
import Header from '../components/Header'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import DetailModal from '../components/DetailModal'
import SearchModal from '../components/SearchModal'
import { useAuth, useScroll, useTMDB } from '../hooks'

function Dashboard() {
    const { currentUser, logout } = useAuth()
    const scrolled = useScroll(50)
    const { data: trendingNow, loading, error } = useTMDB('/trending/all/day')

    const [selectedItem, setSelectedItem] = useState(null)
    const [showSearch, setShowSearch] = useState(false)

    const handleItemClick = (item, mediaType) => {
        setSelectedItem({ ...item, media_type: mediaType || item.media_type })
    }

    const handleSearchSelect = (item) => {
        setSelectedItem(item)
    }

    if (!currentUser) return null

    return (
        <div className="min-h-screen bg-black text-white">
            <Header
                scrolled={scrolled}
                currentPage="home"
                currentUser={currentUser}
                onLogout={logout}
                onSearchClick={() => setShowSearch(true)}
            />
            <div className="relative h-[80vh] md:h-[90vh]">
                <div className="absolute inset-0">
                    <div className="w-full h-full relative bg-black">
                        <img
                            src="https://image.tmdb.org/t/p/original/3V4kLQg0kSqPLctI5ziYWabAZYF.jpg"
                            alt="The Housemaid"
                            className="w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>

                        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent"></div>
                    </div>
                </div>
                <div className="relative h-full flex items-center px-4 md:px-12">
                    <div className="max-w-xl space-y-4 md:space-y-6">
                        <div className="flex items-center gap-2">
                            <span className="text-red-600 font-bold text-sm tracking-wider">A SERIES</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight drop-shadow-2xl">
                            The<br />HOUSEMAID
                        </h1>
                        <p className="text-base md:text-xl text-white/90 max-w-md leading-relaxed drop-shadow-lg">
                            A psychological thriller that explores the dark secrets within a wealthy household.
                        </p>
                        <div className="flex items-center gap-3 pt-2">
                            <button className="bg-white hover:bg-white/80 text-black px-6 md:px-8 py-2 md:py-3 rounded flex items-center gap-2 font-semibold transition-all">
                                <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                                </svg>
                                <span className="text-sm md:text-base">Play</span>
                            </button>
                            <button className="bg-gray-500/70 hover:bg-gray-500/50 text-white px-6 md:px-8 py-2 md:py-3 rounded flex items-center gap-2 font-semibold transition-all">
                                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-sm md:text-base">More Info</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="relative z-10 -mt-18 px-4 md:px-12 pb-12 space-y-12">
                <div>
                    <h2 className="text-xl md:text-2xl font-bold mb-4">Trending Now</h2>
                    {error ? (
                        <ErrorMessage message="Failed to load trending content" />
                    ) : loading ? (
                        <LoadingSpinner message="Loading trending content..." />
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 md:gap-3">
                            {trendingNow.map((item) => (
                                <div
                                    key={item.id}
                                    onClick={() => handleItemClick(item, item.media_type)}
                                    className="group cursor-pointer"
                                >
                                    <div className="relative aspect-video rounded overflow-hidden bg-gray-800">
                                        {item.backdrop_path ? (
                                            <img
                                                src={`https://image.tmdb.org/t/p/w500${item.backdrop_path}`}
                                                alt={item.title || item.name}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900">
                                                <svg className="w-12 h-12 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                                                </svg>
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all"></div>
                                    </div>
                                    <div className="mt-2">
                                        <h3 className="text-sm font-medium line-clamp-1">{item.title || item.name}</h3>
                                        <span className="text-xs text-yellow-500 flex items-center gap-1 mt-1">
                                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                            {item.vote_average?.toFixed(1)}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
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

export default Dashboard
