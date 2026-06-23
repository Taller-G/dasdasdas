import { PageResponseDto } from '../dtos/PageDto.js';

/**
 * Get Page Use Case
 * Retrieves a page by ID or slug
 */
export class GetPageUseCase {
  constructor(pageRepository) {
    this.pageRepository = pageRepository;
  }

  /**
   * Executes the use case
   * @param {Object} params - The search parameters
   * @param {string} params.id - Page ID
   * @param {string} params.slug - Page slug
   * @returns {Promise<PageResponseDto|null>} The found page or null
   */
  async execute({ id, slug }) {
    if (!id && !slug) {
      throw new Error('Either id or slug must be provided');
    }

    let page = null;

    if (id) {
      page = await this.pageRepository.findById(id);
    } else if (slug) {
      page = await this.pageRepository.findBySlug(slug);
    }

    if (!page) {
      return null;
    }

    return PageResponseDto.fromDomain(page);
  }
}