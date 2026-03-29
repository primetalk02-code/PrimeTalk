// Textbook Type Definitions

/**
 * @typedef {Object} TextbookPage
 * @property {string} id - Unique page identifier
 * @property {string} content - Main text content
 * @property {string} [audioUrl] - Audio file URL for pronunciation
 * @property {Array<VocabularyWord>} [vocabulary] - Vocabulary words for this page
 * @property {Array<Dialogue>} [dialogues] - Conversation sections
 * @property {Array<string>} [grammarPoints] - Grammar explanations
 */

/**
 * @typedef {Object} VocabularyWord
 * @property {string} word - The vocabulary word
 * @property {string} definition - Word definition
 * @property {string} [example] - Example sentence
 * @property {string} [pronunciation] - Phonetic pronunciation
 * @property {string} [partOfSpeech] - Grammar part of speech
 */

/**
 * @typedef {Object} Dialogue
 * @property {string} id - Unique dialogue identifier
 * @property {Array<DialogueLine>} lines - Conversation lines
 * @property {string} [context] - Context or situation description
 */

/**
 * @typedef {Object} DialogueLine
 * @property {string} speaker - Speaker name (Teacher/Student/etc.)
 * @property {string} text - Line text content
 * @property {string} [pronunciation] - Phonetic pronunciation
 */

/**
 * @typedef {Object} Textbook
 * @property {string} id - Unique textbook identifier
 * @property {string} title - Textbook title
 * @property {string} description - Textbook description
 * @property {string} level - CEFR level (A1, A2, B1, B2, C1, C2)
 * @property {string} category - Textbook category
 * @property {Array<TextbookPage>} pages - Textbook pages
 * @property {string} [coverImage] - Cover image URL
 * @property {number} totalPages - Total number of pages
 * @property {string} [author] - Textbook author
 * @property {string} [createdAt] - Creation timestamp
 */

/**
 * @typedef {Object} TextbookProgress
 * @property {string} lessonId - Associated lesson ID
 * @property {string} textbookId - Textbook ID
 * @property {number} currentPage - Current page number (1-based)
 * @property {number} progress - Progress percentage (0-100)
 * @property {string} lastReadAt - Last reading timestamp
 * @property {Array<number>} completedPages - Array of completed page numbers
 */

export const TEXTBOOK_LEVELS = [
  'A1', 'A2', 'B1', 'B2', 'C1', 'C2'
]

export const TEXTBOOK_CATEGORIES = [
  'Daily Conversation',
  'Business English',
  'IELTS Preparation',
  'Travel English',
  'Grammar Focus',
  'Academic English',
  'Pronunciation',
  'Vocabulary Building'
]