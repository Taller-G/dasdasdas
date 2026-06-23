import { ArticleResponseDTO } from '../dtos/article-response-dto.js'

/**
 * List Articles Use Case
 * Retrieves all articles with optional filtering
 */
export class ListArticlesUseCase {
  constructor(articleRepository, articleService) {
    this.articleRepository = articleRepository
    this.articleService = articleService
  }

  async execute(filter = {}) {
    let articles

    if (filter.authorEmail) {
      articles = await this.articleRepository.findByAuthor(filter.authorEmail)
    } else if (filter.tag) {
      articles = await this.articleRepository.findByTag(filter.tag)
    } else {
      articles = await this.articleRepository.findAll()
    }

    // Sort by published date (newest first)
    articles.sort((a, b) => b.publishedDate - a.publishedDate)

    // Include summary for list view
    return articles.map(article => {
      const summary = this.articleService.extractSummary(article.content)
      return ArticleResponseDTO.fromArticle(article, { summary })
    })
  }
}