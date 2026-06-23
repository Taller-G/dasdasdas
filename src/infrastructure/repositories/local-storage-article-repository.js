import { ArticleRepository } from '../../domain/repositories/article-repository.js'
import { Article } from '../../domain/entities/article.js'
import { Author } from '../../domain/value-objects/author.js'

/**
 * Local Storage Article Repository
 * Implementation of ArticleRepository using browser localStorage
 */
export class LocalStorageArticleRepository extends ArticleRepository {
  constructor() {
    super()
    this.storageKey = 'dddddd_articles'
  }

  async save(article) {
    const articles = this.#loadArticles()
    articles[article.id] = this.#serializeArticle(article)
    this.#saveArticles(articles)
    return article
  }

  async findById(id) {
    const articles = this.#loadArticles()
    const data = articles[id]
    return data ? this.#deserializeArticle(data) : null
  }

  async findAll() {
    const articles = this.#loadArticles()
    return Object.values(articles).map(data => this.#deserializeArticle(data))
  }

  async findByAuthor(authorEmail) {
    const articles = this.#loadArticles()
    return Object.values(articles)
      .filter(data => data.author.email === authorEmail)
      .map(data => this.#deserializeArticle(data))
  }

  async findByTag(tag) {
    const articles = this.#loadArticles()
    return Object.values(articles)
      .filter(data => data.tags.includes(tag))
      .map(data => this.#deserializeArticle(data))
  }

  async delete(id) {
    const articles = this.#loadArticles()
    const existed = id in articles
    delete articles[id]
    this.#saveArticles(articles)
    return existed
  }

  async exists(id) {
    const articles = this.#loadArticles()
    return id in articles
  }

  #loadArticles() {
    try {
      const data = localStorage.getItem(this.storageKey)
      return data ? JSON.parse(data) : {}
    } catch (error) {
      console.error('Failed to load articles from localStorage:', error)
      return {}
    }
  }

  #saveArticles(articles) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(articles))
    } catch (error) {
      console.error('Failed to save articles to localStorage:', error)
      throw new Error('Storage operation failed')
    }
  }

  #serializeArticle(article) {
    return {
      id: article.id,
      title: article.title,
      content: article.content,
      author: {
        name: article.author.name,
        email: article.author.email,
        bio: article.author.bio
      },
      publishedDate: article.publishedDate.toISOString(),
      tags: [...article.tags]
    }
  }

  #deserializeArticle(data) {
    const author = new Author(data.author.name, data.author.email, data.author.bio)
    return new Article(
      data.id,
      data.title,
      data.content,
      author,
      new Date(data.publishedDate),
      data.tags
    )
  }
}