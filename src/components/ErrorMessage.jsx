import React from 'react'

function ErrorMessage({ message = "Something went wrong", onRetry }) {
    return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center max-w-md">
                <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-xl font-semibold text-white mb-2">Oops!</h3>
                <p className="text-gray-400 mb-4">{message}</p>
                {onRetry && (
                    <button
                        onClick={onRetry}
                        className="bg-[#e50914] hover:bg-[#c11119] text-white px-6 py-2 rounded transition-colors"
                    >
                        Try Again
                    </button>
                )}
            </div>
        </div>
    )
}

export default ErrorMessage
