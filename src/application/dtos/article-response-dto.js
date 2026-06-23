/**
 * Article Response DTO
 * Data transfer object for article responses
 */
export class ArticleResponseDTO {
  constructor(article, readingTime = null, summary = null) {
    this.id = article.id
    this.title = article.title
    this.content = article.content
    this.author = {
      name: article.author.name,
      email: article.author.email,
      bio: article.author.bio
    }
    this.publishedDate = article.publishedDate.toISOString()
    this.tags = [...article.tags]
    
    if (readingTime) {
      this.readingTime = readingTime
    }
    if (summary) {
      this.summary = summary
    }
  }

  static fromArticle(article, additionalData = {}) {
    return new ArticleResponseDTO(
      article,
      additionalData.readingTime,
      additionalData.summary
    )
  }

  static fromArticles(articles, includeAdditionalData = false) {
    return articles.map(article => {
      const additionalData = includeAdditionalData
        ? { readingTime: null, summary: null } // Would be calculated if needed
        : {}
      return ArticleResponseDTO.fromArticle(article, additionalData)
    })
  }
}