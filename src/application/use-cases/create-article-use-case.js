import { Article } from '../../domain/entities/article.js'
import { Author } from '../../domain/value-objects/author.js'
import { ArticleResponseDTO } from '../dtos/article-response-dto.js'

/**
 * Create Article Use Case
 * Handles the creation of new articles
 */
export class CreateArticleUseCase {
  constructor(articleRepository, articleService, idGenerator) {
    this.articleRepository = articleRepository
    this.articleService = articleService
    this.idGenerator = idGenerator
  }

  async execute(createArticleDTO) {
    // Validate input
    const validation = createArticleDTO.validate()
    if (!validation.isValid) {
      throw new Error(`Validation failed: ${validation.errors.join(', ')}`)
    }

    // Check if an article with the same title already exists
    const slug = this.articleService.generateSlug(createArticleDTO.title)
    const existingArticles = await this.articleRepository.findAll()
    const duplicateTitle = existingArticles.some(
      article => this.articleService.generateSlug(article.title) === slug
    )

    if (duplicateTitle) {
      throw new Error('An article with a similar title already exists')
    }

    // Create value objects
    const author = new Author(
      createArticleDTO.authorName,
      createArticleDTO.authorEmail,
      createArticleDTO.authorBio
    )

    // Create entity
    const article = new Article(
      this.idGenerator.generate(),
      createArticleDTO.title,
      createArticleDTO.content,
      author,
      new Date(),
      createArticleDTO.tags
    )

    // Calculate additional data
    const readingTime = this.articleService.calculateReadingTime(article.content)
    const summary = this.articleService.extractSummary(article.content)

    // Persist
    await this.articleRepository.save(article)

    // Return DTO
    return ArticleResponseDTO.fromArticle(article, {
      readingTime,
      summary
    })
  }
}