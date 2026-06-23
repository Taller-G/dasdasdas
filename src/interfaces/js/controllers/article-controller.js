/**
 * Article Controller
 * Handles all article-related UI interactions
 */
export class ArticleController {
  constructor(createArticleUseCase, getArticleUseCase, listArticlesUseCase) {
    this.createArticleUseCase = createArticleUseCase
    this.getArticleUseCase = getArticleUseCase
    this.listArticlesUseCase = listArticlesUseCase
  }

  async createArticle(formData) {
    try {
      const createDto = {
        title: formData.get('title'),
        content: formData.get('content'),
        authorName: formData.get('authorName'),
        authorEmail: formData.get('authorEmail'),
        authorBio: formData.get('authorBio'),
        tags: formData.get('tags')
          ? formData.get('tags').split(',').map(tag => tag.trim()).filter(Boolean)
          : []
      }

      const article = await this.createArticleUseCase.execute(createDto)
      return { success: true, data: article }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  async getArticle(articleId) {
    try {
      const article = await this.getArticleUseCase.execute(articleId)
      return { success: true, data: article }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  async listArticles(filter = {}) {
    try {
      const articles = await this.listArticlesUseCase.execute(filter)
      return { success: true, data: articles }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }
}