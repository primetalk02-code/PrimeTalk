import { supabase } from '../../lib/supabaseClient'

/**
 * Textbook Service - Handles textbook data operations
 */
export const textbookService = {
  /**
   * Get all available textbooks
   * @param {string} level - Filter by level (optional)
   * @param {string} category - Filter by category (optional)
   * @returns {Promise<Array<Textbook>>}
   */
  async getTextbooks(level = null, category = null) {
    try {
      let query = supabase
        .from('textbooks')
        .select('*')
        .order('title', { ascending: true })

      if (level) {
        query = query.eq('level', level)
      }

      if (category) {
        query = query.eq('category', category)
      }

      const { data, error } = await query

      if (error) {
        throw error
      }

      return data || []
    } catch (error) {
      console.error('Error fetching textbooks:', error)
      throw new Error('Failed to fetch textbooks')
    }
  },

  /**
   * Get textbook by ID
   * @param {string} textbookId
   * @returns {Promise<Textbook>}
   */
  async getTextbookById(textbookId) {
    try {
      const { data, error } = await supabase
        .from('textbooks')
        .select('*')
        .eq('id', textbookId)
        .single()

      if (error) {
        throw error
      }

      return data
    } catch (error) {
      console.error('Error fetching textbook:', error)
      throw new Error('Failed to fetch textbook')
    }
  },

  /**
   * Get textbook pages
   * @param {string} textbookId
   * @returns {Promise<Array<TextbookPage>>}
   */
  async getTextbookPages(textbookId) {
    try {
      const { data, error } = await supabase
        .from('textbook_pages')
        .select('*')
        .eq('textbook_id', textbookId)
        .order('page_number', { ascending: true })

      if (error) {
        throw error
      }

      return data || []
    } catch (error) {
      console.error('Error fetching textbook pages:', error)
      throw new Error('Failed to fetch textbook pages')
    }
  },

  /**
   * Get vocabulary for a specific page
   * @param {string} textbookId
   * @param {number} pageNumber
   * @returns {Promise<Array<VocabularyWord>>}
   */
  async getPageVocabulary(textbookId, pageNumber) {
    try {
      const { data, error } = await supabase
        .from('textbook_vocabulary')
        .select('*')
        .eq('textbook_id', textbookId)
        .eq('page_number', pageNumber)
        .order('word', { ascending: true })

      if (error) {
        throw error
      }

      return data || []
    } catch (error) {
      console.error('Error fetching page vocabulary:', error)
      throw new Error('Failed to fetch page vocabulary')
    }
  },

  /**
   * Get dialogues for a specific page
   * @param {string} textbookId
   * @param {number} pageNumber
   * @returns {Promise<Array<Dialogue>>}
   */
  async getPageDialogues(textbookId, pageNumber) {
    try {
      const { data, error } = await supabase
        .from('textbook_dialogues')
        .select('*')
        .eq('textbook_id', textbookId)
        .eq('page_number', pageNumber)
        .order('dialogue_order', { ascending: true })

      if (error) {
        throw error
      }

      return data || []
    } catch (error) {
      console.error('Error fetching page dialogues:', error)
      throw new Error('Failed to fetch page dialogues')
    }
  },

  /**
   * Search textbooks by title or description
   * @param {string} query
   * @returns {Promise<Array<Textbook>>}
   */
  async searchTextbooks(query) {
    try {
      const { data, error } = await supabase
        .from('textbooks')
        .select('*')
        .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
        .order('title', { ascending: true })

      if (error) {
        throw error
      }

      return data || []
    } catch (error) {
      console.error('Error searching textbooks:', error)
      throw new Error('Failed to search textbooks')
    }
  },

  /**
   * Get recommended textbooks based on user level
   * @param {string} userLevel
   * @param {number} limit
   * @returns {Promise<Array<Textbook>>}
   */
  async getRecommendedTextbooks(userLevel, limit = 6) {
    try {
      const { data, error } = await supabase
        .from('textbooks')
        .select('*')
        .eq('level', userLevel)
        .limit(limit)
        .order('title', { ascending: true })

      if (error) {
        throw error
      }

      return data || []
    } catch (error) {
      console.error('Error fetching recommended textbooks:', error)
      throw new Error('Failed to fetch recommended textbooks')
    }
  }
}