import React, { useState } from 'react'

export function VocabularyBlock({ vocabulary, onSave, savedWords = [] }) {
  const [savedVocabulary, setSavedVocabulary] = useState(savedWords)

  const handleSaveWord = (wordData) => {
    if (!savedVocabulary.find(w => w.word === wordData.word)) {
      const newWord = {
        ...wordData,
        savedAt: new Date().toISOString(),
        id: Date.now()
      }
      setSavedVocabulary(prev => [...prev, newWord])
      onSave?.(newWord)
    }
  }

  const isWordSaved = (word) => {
    return savedVocabulary.some(w => w.word === word)
  }

  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">Vocabulary</h3>
      <div className="space-y-3">
        {vocabulary.map((word, index) => (
          <div key={index} className="flex items-center justify-between bg-white p-3 rounded border border-gray-200">
            <div>
              <div className="font-medium text-gray-900">{word.word}</div>
              <div className="text-sm text-gray-600">{word.definition}</div>
              {word.example && (
                <div className="text-xs text-gray-500 mt-1">"{word.example}"</div>
              )}
            </div>
            <button
              onClick={() => handleSaveWord(word)}
              disabled={isWordSaved(word.word)}
              className={`px-3 py-1 rounded text-sm font-medium ${
                isWordSaved(word.word)
                  ? 'bg-green-100 text-green-800 cursor-not-allowed'
                  : 'bg-blue-500 text-white hover:bg-blue-600'
              }`}
            >
              {isWordSaved(word.word) ? 'Saved ✓' : 'Save Word'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}