import React from 'react'

export function TextbookControls({ 
  currentPage, 
  totalPages, 
  onPrev, 
  onNext, 
  onProgressUpdate,
  currentLessonId 
}) {
  const progressPercentage = ((currentPage + 1) / totalPages) * 100

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <button
          onClick={onPrev}
          disabled={currentPage === 0}
          className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          ← Previous
        </button>
        <button
          onClick={onNext}
          disabled={currentPage >= totalPages - 1}
          className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Next →
        </button>
      </div>

      <div className="flex items-center gap-4">
        {/* Progress Bar */}
        <div className="flex items-center gap-2">
          <div className="w-32 bg-gray-300 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <span className="text-sm text-gray-600">
            {currentPage + 1} / {totalPages}
          </span>
        </div>

        {/* Save Progress Button */}
        <button
          onClick={() => onProgressUpdate?.({
            lessonId: currentLessonId,
            page: currentPage + 1,
            progress: progressPercentage,
            timestamp: new Date().toISOString()
          })}
          className="px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
        >
          Save Progress
        </button>
      </div>
    </div>
  )
}