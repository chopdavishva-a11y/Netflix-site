import React, { useState, useEffect } from 'react'
import { useSearch } from '../hooks'
import LoadingSpinner from './LoadingSpinner'

function SearchModal({ isOpen, onClose, onSelectItem }) {
    const [query, setQuery] = useState('')
    const { searchResults, loading, handleSearch } = useSearch()

    useEffect(() => {
        const timer = setTimeout(() => {
            if (query) {
                handleSearch(query)
            }
        }, 500) // Debounce search

        return () => clearTimeout(timer)
    }, [query, handleSearch])

    if (!isOpen) return null

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose()
        }
    }

    const handleItemClick = (item) => {
        onSelectItem(item)
        setQuery('')
        onClose()
    }

    return (
        <div
            className="fixed inset-0 bg-black/90 z-50 flex items-start justify-center pt-20 px-4"
            onClick={handleBackdropClick}
        >
            <div className="w-full max-w-3xl">
                {/* Search Input */}
                <div className="relative mb-8">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search for movies, TV shows..."
                        className="w-full bg-[#141414] text-white px-6 py-4 pr-12 rounded text-lg focus:outline-none focus:ring-2 focus:ring-[#e50914]"
                        autoFocus
                    />
                    <button
                        onClick={onClose}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Search Results */}
                <div className="max-h-[60vh] overflow-y-auto">
                    {loading ? (
                        <LoadingSpinner message="Searching..." />
                    ) : searchResults.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {searchResults
                                .filter(item => item.media_type !== 'person' && (item.poster_path || item.backdrop_path))
                                .map((item) => (
                                    <div
                                        key={item.id}
                                        onClick={() => handleItemClick(item)}
                                        className="cursor-pointer group"
                                    >
                                        <div className="relative aspect-[2/3] rounded overflow-hidden bg-gray-800">
                                            {item.poster_path ? (
                                                <img
                                                    src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                                                    alt={item.title || item.name}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                />
                                            ) : item.backdrop_path ? (
                                                <img
                                                    src={`https://image.tmdb.org/t/p/w500${item.backdrop_path}`}
                                                    alt={item.title || item.name}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                />
                                            ) : null}
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300"></div>
                                        </div>
                                        <div className="mt-2">
                                            <h3 className="text-sm font-medium line-clamp-1">{item.title || item.name}</h3>
                                            <p className="text-xs text-gray-400 mt-1">
                                                {item.media_type === 'movie' ? 'Movie' : 'TV Show'} • {item.release_date?.split('-')[0] || item.first_air_date?.split('-')[0] || 'N/A'}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    ) : query ? (
                        <div className="text-center py-12">
                            <p className="text-gray-400">No results found for "{query}"</p>
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <svg className="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <p className="text-gray-400">Start typing to search...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default SearchModal
