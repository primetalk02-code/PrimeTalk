import React, { useState, useRef, useEffect } from 'react'
import { DialogueSection } from './DialogueSection'
import { VocabularySection } from './VocabularySection'
import { AudioSection } from './AudioSection'

export function TextbookLesson({ 
  lesson, 
  onVocabularySave, 
  onSectionChange,
  currentSectionIndex = 0 
}) {
  const [activeSection, setActiveSection] = useState(currentSectionIndex)
  const [savedVocabulary, setSavedVocabulary] = useState([])
  const scrollContainerRef = useRef(null)

  const handleVocabularySave = (wordData) => {
    const newWord = {
      ...wordData,
      savedAt: new Date().toISOString(),
      id: Date.now()
    }
    setSavedVocabulary(prev => [...prev, newWord])
    onVocabularySave?.(newWord)
  }

  const scrollToSection = (index) => {
    if (scrollContainerRef.current) {
      const sections = scrollContainerRef.current.querySelectorAll('.lesson-section')
      const targetSection = sections[index]
      if (targetSection) {
        targetSection.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        })
        setActiveSection(index)
        onSectionChange?.(index)
      }
    }
  }

  const handleNextSection = () => {
    if (activeSection < lesson.sections.length - 1) {
      scrollToSection(activeSection + 1)
    }
  }

  const handlePrevSection = () => {
    if (activeSection > 0) {
      scrollToSection(activeSection - 1)
    }
  }

  const renderSection = (section, index) => {
    switch (section.type) {
      case 'dialogue':
        return (
          <DialogueSection
            key={index}
            section={section}
            onVocabularySave={handleVocabularySave}
            isActive={activeSection === index}
          />
        )
      case 'vocabulary':
        return (
          <VocabularySection
            key={index}
            section={section}
            onVocabularySave={handleVocabularySave}
            savedWords={savedVocabulary}
            isActive={activeSection === index}
          />
        )
      case 'audio':
        return (
          <AudioSection
            key={index}
            section={section}
            isActive={activeSection === index}
          />
        )
      default:
        return (
          <div key={index} className="lesson-section bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{section.title}</h3>
            <p className="text-gray-700">{section.content}</p>
          </div>
        )
    }
  }

  return (
    <div className="h-full flex flex-col">
      {/* Lesson Header */}
      <div className="bg-gray-50 border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{lesson.title}</h2>
            <p className="text-sm text-gray-600">
              Section {activeSection + 1} of {lesson.sections.length}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
              {lesson.level}
            </span>
            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
              {lesson.category}
            </span>
          </div>
        </div>
      </div>

      {/* Scrollable Content Area */}
      <div 
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto scroll-smooth"
        style={{ scrollSnapType: 'y mandatory' }}
      >
        {lesson.sections.map((section, index) => (
          <div 
            key={index} 
            className="lesson-section"
            style={{ scrollSnapAlign: 'start' }}
          >
            {renderSection(section, index)}
          </div>
        ))}
      </div>

      {/* Navigation Controls */}
      <div className="bg-gray-50 border-t border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevSection}
              disabled={activeSection === 0}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              ← Previous
            </button>
            <button
              onClick={handleNextSection}
              disabled={activeSection >= lesson.sections.length - 1}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next →
            </button>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center gap-2">
            <div className="w-32 bg-gray-300 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full"
                style={{ width: `${((activeSection + 1) / lesson.sections.length) * 100}%` }}
              />
            </div>
            <span className="text-sm text-gray-600">
              {activeSection + 1} / {lesson.sections.length}
            </span>
          </div>
        </div>

        {/* Section Navigation Dots */}
        <div className="flex justify-center gap-2 mt-4">
          {lesson.sections.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToSection(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === activeSection ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}