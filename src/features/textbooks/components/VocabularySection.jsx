import React, { useState } from 'react'

export function VocabularySection({ 
  section, 
  onVocabularySave, 
  savedWords = [],
  isActive = false 
}) {
  const [savedVocabulary, setSavedVocabulary] = useState(savedWords)
  const [hoveredWord, setHoveredWord] = useState(null)

  const handleSaveWord = (wordData) => {
    if (!savedVocabulary.find(w => w.word === wordData.word)) {
      const newWord = {
        ...wordData,
        savedAt: new Date().toISOString(),
        id: Date.now()
      }
      setSavedVocabulary(prev => [...prev, newWord])
      onVocabularySave?.(newWord)
    }
  }

  const isWordSaved = (word) => {
    return savedVocabulary.some(w => w.word === word)
  }

  const playPronunciation = (audioUrl) => {
    if (audioUrl) {
      const audio = new Audio(audioUrl)
      audio.play()
    }
  }

  return (
    <div className={`vocabulary-section bg-white rounded-lg p-6 shadow-sm border border-gray-200 ${
      isActive ? 'ring-2 ring-blue-200' : ''
    }`}>
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{section.title || 'Vocabulary'}</h3>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
            {section.words?.length || 0} words
          </span>
          {section.audioUrl && (
            <button
              onClick={() => playPronunciation(section.audioUrl)}
              className="p-2 bg-purple-100 text-purple-600 rounded-full hover:bg-purple-200 transition-colors"
            >
              🔊
            </button>
          )}
        </div>
      </div>

      {/* Vocabulary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {section.words?.map((word, index) => (
          <div 
            key={index}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            onMouseEnter={() => setHoveredWord(word.word)}
            onMouseLeave={() => setHoveredWord(null)}
          >
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="font-medium text-gray-900 text-lg">{word.word}</div>
                {word.pronunciation && (
                  <div className="text-sm text-gray-600">{word.pronunciation}</div>
                )}
                {word.partOfSpeech && (
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {word.partOfSpeech}
                  </span>
                )}
              </div>
              <button
                onClick={() => handleSaveWord(word)}
                disabled={isWordSaved(word.word)}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  isWordSaved(word.word)
                    ? 'bg-green-100 text-green-800 cursor-not-allowed'
                    : 'bg-purple-500 text-white hover:bg-purple-600'
                }`}
              >
                {isWordSaved(word.word) ? 'Saved ✓' : 'Save'}
              </button>
            </div>
            
            <div className="text-gray-700 text-sm mb-2">{word.definition}</div>
            
            {word.example && (
              <div className="text-xs text-gray-600 italic">
                "{word.example}"
              </div>
            )}

            {/* Pronunciation Audio */}
            {word.audioUrl && (
              <div className="mt-2">
                <button
                  onClick={() => playPronunciation(word.audioUrl)}
                  className="text-purple-600 hover:text-purple-800 text-sm font-medium"
                >
                  🔊 Listen to pronunciation
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Interactive Text */}
      {section.interactiveText && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Interactive Text</h4>
          <div className="text-gray-800 leading-relaxed">
            {section.interactiveText.split(' ').map((word, index) => {
              const isVocabularyWord = section.words?.some(v => v.word.toLowerCase() === word.toLowerCase().replace(/[.,!?]/g, ''))
              return (
                <span
                  key={index}
                  className={`cursor-pointer ${
                    isVocabularyWord 
                      ? `hover:bg-yellow-200 px-1 rounded ${
                          hoveredWord === word ? 'bg-yellow-300 font-medium' : ''
                        }`
                      : ''
                  }`}
                  onClick={() => {
                    if (isVocabularyWord) {
                      const vocabWord = section.words?.find(v => v.word.toLowerCase() === word.toLowerCase().replace(/[.,!?]/g, ''))
                      if (vocabWord) {
                        handleSaveWord(vocabWord)
                      }
                    }
                  }}
                  style={{ margin: '0 2px' }}
                >
                  {word}{' '}
                </span>
              )
            })}
          </div>
        </div>
      )}

      {/* Saved Words Summary */}
      {savedVocabulary.length > 0 && (
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <h4 className="text-sm font-semibold text-green-900 mb-2">
            Saved Words ({savedVocabulary.length})
          </h4>
          <div className="flex flex-wrap gap-2">
            {savedVocabulary.map((word, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-green-200 text-green-800 text-xs rounded-full"
              >
                {word.word}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}