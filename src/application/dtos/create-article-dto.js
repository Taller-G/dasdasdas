/**
 * Create Article DTO
 * Data transfer object for article creation
 */
export class CreateArticleDTO {
  constructor(data) {
    this.title = data.title
    this.content = data.content
    this.authorName = data.authorName
    this.authorEmail = data.authorEmail
    this.authorBio = data.authorBio || ''
    this.tags = data.tags || []
  }

  validate() {
    const errors = []

    if (!this.title) {
      errors.push('Title is required')
    }
    if (!this.content) {
      errors.push('Content is required')
    }
    if (!this.authorName) {
      errors.push('Author name is required')
    }
    if (!this.authorEmail) {
      errors.push('Author email is required')
    }

    return {
      isValid: errors.length === 0,
      errors
    }
  }
}