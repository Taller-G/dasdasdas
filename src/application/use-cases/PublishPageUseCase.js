import { PageResponseDto } from '../dtos/PageDto.js';

/**
 * Publish Page Use Case
 * Publishes a draft page
 */
export class PublishPageUseCase {
  constructor(pageRepository) {
    this.pageRepository = pageRepository;
  }

  /**
   * Executes the use case
   * @param {string} pageId - The ID of the page to publish
   * @returns {Promise<PageResponseDto>} The published page
   */
  async execute(pageId) {
    // Find the page
    const page = await this.pageRepository.findById(pageId);

    if (!page) {
      throw new Error('Page not found');
    }

    // Publish the page (domain logic)
    page.publish();

    // Save the updated page
    const savedPage = await this.pageRepository.save(page);

    // Return as DTO
    return PageResponseDto.fromDomain(savedPage);
  }
}