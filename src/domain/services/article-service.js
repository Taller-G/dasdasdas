/**
 * Article Domain Service
 * Contains business logic that doesn't belong to a single entity
 */
export class ArticleService {
  calculateReadingTime(content) {
    if (!content || typeof content !== 'string') {
      throw new Error('Content must be a non-empty string')
    }

    // Average reading speed is 200-250 words per minute
    const wordsPerMinute = 200
    const wordCount = content.trim().split(/\s+/).length
    const readingTime = Math.ceil(wordCount / wordsPerMinute)

    return {
      minutes: readingTime,
      wordCount: wordCount
    }
  }

  generateSlug(title) {
    if (!title || typeof title !== 'string') {
      throw new Error('Title must be a non-empty string')
    }

    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '') // Remove special characters
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
      .replace(/^-+|-+$/g, '') // Remove leading/trailing hyphens
  }

  extractSummary(content, maxLength = 150) {
    if (!content || typeof content !== 'string') {
      throw new Error('Content must be a non-empty string')
    }
    if (maxLength < 10) {
      throw new Error('Max length must be at least 10 characters')
    }

    const cleanContent = content
      .replace(/<[^>]*>/g, '') // Remove HTML tags
      .replace(/\s+/g, ' ') // Normalize whitespace
      .trim()

    if (cleanContent.length <= maxLength) {
      return cleanContent
    }

    // Find the last complete word within maxLength
    const truncated = cleanContent.substring(0, maxLength)
    const lastSpaceIndex = truncated.lastIndexOf(' ')

    if (lastSpaceIndex === -1) {
      return truncated + '...'
    }

    return truncated.substring(0, lastSpaceIndex) + '...'
  }
}