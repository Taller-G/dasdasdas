/**
 * Article Repository Interface
 * Defines the contract for article persistence
 */
export class ArticleRepository {
  async save(article) {
    throw new Error('Method save() must be implemented')
  }

  async findById(id) {
    throw new Error('Method findById() must be implemented')
  }

  async findAll() {
    throw new Error('Method findAll() must be implemented')
  }

  async findByAuthor(authorEmail) {
    throw new Error('Method findByAuthor() must be implemented')
  }

  async findByTag(tag) {
    throw new Error('Method findByTag() must be implemented')
  }

  async delete(id) {
    throw new Error('Method delete() must be implemented')
  }

  async exists(id) {
    throw new Error('Method exists() must be implemented')
  }
}