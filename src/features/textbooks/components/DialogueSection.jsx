import React from 'react'

export function DialogueSection({ dialogues, onWordClick }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">Conversation Practice</h3>
      <div className="space-y-4">
        {dialogues.map((dialogue, index) => (
          <div key={index} className="bg-white rounded border border-gray-200 p-4">
            <div className="space-y-2">
              {dialogue.lines.map((line, lineIndex) => (
                <div key={lineIndex} className="flex gap-3">
                  <span className={`text-sm font-semibold px-2 py-1 rounded ${
                    line.speaker === 'Teacher' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {line.speaker}:
                  </span>
                  <div className="text-sm text-gray-800">
                    {line.text.split(' ').map((word, wordIndex) => (
                      <span
                        key={wordIndex}
                        className="cursor-pointer hover:bg-yellow-200"
                        onClick={() => onWordClick?.(word)}
                        style={{ margin: '0 2px' }}
                      >
                        {word}{' '}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}