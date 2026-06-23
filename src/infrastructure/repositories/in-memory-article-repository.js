import { ArticleRepository } from '../../domain/repositories/article-repository.js'

/**
 * In-Memory Article Repository
 * Implementation of ArticleRepository for development/testing
 */
export class InMemoryArticleRepository extends ArticleRepository {
  constructor() {
    super()
    this.articles = new Map()
  }

  async save(article) {
    this.articles.set(article.id, this.#cloneArticle(article))
    return article
  }

  async findById(id) {
    const article = this.articles.get(id)
    return article ? this.#cloneArticle(article) : null
  }

  async findAll() {
    return Array.from(this.articles.values()).map(article => this.#cloneArticle(article))
  }

  async findByAuthor(authorEmail) {
    return Array.from(this.articles.values())
      .filter(article => article.author.email === authorEmail)
      .map(article => this.#cloneArticle(article))
  }

  async findByTag(tag) {
    return Array.from(this.articles.values())
      .filter(article => article.tags.includes(tag))
      .map(article => this.#cloneArticle(article))
  }

  async delete(id) {
    const existed = this.articles.has(id)
    this.articles.delete(id)
    return existed
  }

  async exists(id) {
    return this.articles.has(id)
  }

  // Private helper to create deep copies to prevent external mutations
  #cloneArticle(article) {
    return {
      ...article,
      author: { ...article.author },
      tags: [...article.tags],
      publishedDate: new Date(article.publishedDate)
    }
  }
}