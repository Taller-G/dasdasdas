/**
 * PageRepository Interface
 * Defines the contract for page persistence
 */
export class PageRepository {
  /**
   * Finds a page by its ID
   * @param {string} id - The page ID
   * @returns {Promise<Page|null>} The page if found, null otherwise
   */
  async findById(id) {
    throw new Error('Method not implemented');
  }

  /**
   * Finds a page by its slug
   * @param {string} slug - The page slug
   * @returns {Promise<Page|null>} The page if found, null otherwise
   */
  async findBySlug(slug) {
    throw new Error('Method not implemented');
  }

  /**
   * Finds all pages
   * @param {Object} options - Query options
   * @param {boolean} options.isPublished - Filter by published status
   * @param {number} options.limit - Maximum number of results
   * @param {number} options.offset - Number of results to skip
   * @returns {Promise<Page[]>} Array of pages
   */
  async findAll(options = {}) {
    throw new Error('Method not implemented');
  }

  /**
   * Saves a page (creates or updates)
   * @param {Page} page - The page to save
   * @returns {Promise<Page>} The saved page
   */
  async save(page) {
    throw new Error('Method not implemented');
  }

  /**
   * Deletes a page by its ID
   * @param {string} id - The page ID
   * @returns {Promise<boolean>} True if deleted, false if not found
   */
  async deleteById(id) {
    throw new Error('Method not implemented');
  }

  /**
   * Counts pages matching criteria
   * @param {Object} criteria - Count criteria
   * @param {boolean} criteria.isPublished - Filter by published status
   * @returns {Promise<number>} The count
   */
  async count(criteria = {}) {
    throw new Error('Method not implemented');
  }

  /**
   * Checks if a slug is already in use
   * @param {string} slug - The slug to check
   * @param {string} excludeId - ID to exclude from check (for updates)
   * @returns {Promise<boolean>} True if slug exists, false otherwise
   */
  async slugExists(slug, excludeId = null) {
    throw new Error('Method not implemented');
  }
}