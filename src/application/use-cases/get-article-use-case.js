import { ArticleResponseDTO } from '../dtos/article-response-dto.js'

/**
 * Get Article Use Case
 * Retrieves a single article by ID
 */
export class GetArticleUseCase {
  constructor(articleRepository, articleService) {
    this.articleRepository = articleRepository
    this.articleService = articleService
  }

  async execute(articleId) {
    if (!articleId) {
      throw new Error('Article ID is required')
    }

    const article = await this.articleRepository.findById(articleId)
    
    if (!article) {
      throw new Error(`Article with ID ${articleId} not found`)
    }

    // Calculate additional data
    const readingTime = this.articleService.calculateReadingTime(article.content)
    const summary = this.articleService.extractSummary(article.content)

    return ArticleResponseDTO.fromArticle(article, {
      readingTime,
      summary
    })
  }
}