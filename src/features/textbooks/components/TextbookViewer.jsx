import React, { useState, useEffect } from 'react'
import { TextbookControls } from './TextbookControls'
import { AudioPlayer } from './AudioPlayer'
import { VocabularyBlock } from './VocabularyBlock'
import { DialogueSection } from './DialogueSection'

export default function TextbookViewer({ 
  textbook, 
  onVocabularySave, 
  onProgressUpdate,
  currentLessonId 
}) {
  const [currentPage, setCurrentPage] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [highlightedWord, setHighlightedWord] = useState(null)
  const [savedVocabulary, setSavedVocabulary] = useState([])

  const handlePageChange = (direction) => {
    if (direction === 'next' && currentPage < textbook.pages.length - 1) {
      setCurrentPage(prev => prev + 1)
    } else if (direction === 'prev' && currentPage > 0) {
      setCurrentPage(prev => prev - 1)
    }
  }

  const handleWordClick = (word) => {
    setHighlightedWord(word)
  }

  const handleSaveVocabulary = (wordData) => {
    setSavedVocabulary(prev => [...prev, wordData])
    onVocabularySave?.(wordData)
  }

  const handleAudioPlay = () => {
    setIsPlaying(true)
  }

  const handleAudioPause = () => {
    setIsPlaying(false)
  }

  if (!textbook) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-4">📚</div>
          <p className="text-lg font-semibold text-gray-900 mb-2">No Textbook Loaded</p>
          <p className="text-sm">Select a lesson to begin reading</p>
        </div>
      </div>
    )
  }

  const currentPageData = textbook.pages[currentPage]

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{textbook.title}</h2>
            <p className="text-sm text-gray-600">
              Page {currentPage + 1} of {textbook.pages.length}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
              {textbook.level}
            </span>
            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
              {textbook.category}
            </span>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6">
        {/* Audio Player */}
        {currentPageData.audioUrl && (
          <div className="mb-6">
            <AudioPlayer
              audioUrl={currentPageData.audioUrl}
              onPlay={handleAudioPlay}
              onPause={handleAudioPause}
              isPlaying={isPlaying}
              onWordHighlight={setHighlightedWord}
            />
          </div>
        )}

        {/* Main Content */}
        <div className="prose max-w-none mb-6">
          <div className="text-lg leading-relaxed text-gray-800">
            {currentPageData.content.split(' ').map((word, index) => (
              <span
                key={index}
                className={`cursor-pointer ${
                  highlightedWord === word ? 'bg-yellow-200 font-medium' : ''
                }`}
                onClick={() => handleWordClick(word)}
                style={{ margin: '0 2px' }}
              >
                {word}{' '}
              </span>
            ))}
          </div>
        </div>

        {/* Vocabulary Block */}
        {currentPageData.vocabulary && currentPageData.vocabulary.length > 0 && (
          <div className="mb-6">
            <VocabularyBlock
              vocabulary={currentPageData.vocabulary}
              onSave={handleSaveVocabulary}
              savedWords={savedVocabulary}
            />
          </div>
        )}

        {/* Dialogue Section */}
        {currentPageData.dialogues && currentPageData.dialogues.length > 0 && (
          <div className="mb-6">
            <DialogueSection
              dialogues={currentPageData.dialogues}
              onWordClick={handleWordClick}
            />
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="bg-gray-50 border-t border-gray-200 p-4">
        <TextbookControls
          currentPage={currentPage}
          totalPages={textbook.pages.length}
          onPrev={() => handlePageChange('prev')}
          onNext={() => handlePageChange('next')}
          onProgressUpdate={onProgressUpdate}
          currentLessonId={currentLessonId}
        />
      </div>
    </div>
  )
}