/**
 * Article entity
 * Represents a content article in the system
 */
export class Article {
  constructor(id, title, content, author, publishedDate, tags = []) {
    this.#validateId(id)
    this.#validateTitle(title)
    this.#validateContent(content)
    this.#validateAuthor(author)
    this.#validatePublishedDate(publishedDate)
    this.#validateTags(tags)

    this.id = id
    this.title = title
    this.content = content
    this.author = author
    this.publishedDate = publishedDate
    this.tags = [...tags] // Defensive copy
  }

  #validateId(id) {
    if (!id || typeof id !== 'string') {
      throw new Error('Article ID must be a non-empty string')
    }
  }

  #validateTitle(title) {
    if (!title || typeof title !== 'string') {
      throw new Error('Article title must be a non-empty string')
    }
    if (title.length > 200) {
      throw new Error('Article title must not exceed 200 characters')
    }
  }

  #validateContent(content) {
    if (!content || typeof content !== 'string') {
      throw new Error('Article content must be a non-empty string')
    }
  }

  #validateAuthor(author) {
    if (!author || typeof author !== 'object' || !author.name) {
      throw new Error('Article must have a valid author')
    }
  }

  #validatePublishedDate(date) {
    if (!(date instanceof Date) || isNaN(date)) {
      throw new Error('Published date must be a valid Date')
    }
    if (date > new Date()) {
      throw new Error('Published date cannot be in the future')
    }
  }

  #validateTags(tags) {
    if (!Array.isArray(tags)) {
      throw new Error('Tags must be an array')
    }
    if (tags.some(tag => typeof tag !== 'string' || tag.length === 0)) {
      throw new Error('All tags must be non-empty strings')
    }
  }

  addTag(tag) {
    if (typeof tag !== 'string' || tag.length === 0) {
      throw new Error('Tag must be a non-empty string')
    }
    if (this.tags.includes(tag)) {
      throw new Error('Tag already exists')
    }
    this.tags.push(tag)
  }

  removeTag(tag) {
    const index = this.tags.indexOf(tag)
    if (index === -1) {
      throw new Error('Tag not found')
    }
    this.tags.splice(index, 1)
  }

  updateContent(newContent) {
    this.#validateContent(newContent)
    this.content = newContent
  }

  isPublished() {
    return this.publishedDate <= new Date()
  }
}