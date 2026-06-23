import { PageResponseDto, PageListDto } from '../dtos/PageDto.js';

/**
 * List Pages Use Case
 * Retrieves a paginated list of pages
 */
export class ListPagesUseCase {
  constructor(pageRepository) {
    this.pageRepository = pageRepository;
  }

  /**
   * Executes the use case
   * @param {PageQueryDto} dto - The query parameters
   * @returns {Promise<PageListDto>} The page list
   */
  async execute(dto) {
    // Get pages from repository
    const pages = await this.pageRepository.findAll({
      isPublished: dto.isPublished,
      limit: dto.limit,
      offset: dto.offset,
    });

    // Get total count for pagination
    const total = await this.pageRepository.count({
      isPublished: dto.isPublished,
    });

    // Convert to DTOs
    const pageDtos = pages.map(page => PageResponseDto.fromDomain(page));

    return new PageListDto({
      pages: pageDtos,
      total: total,
      limit: dto.limit,
      offset: dto.offset,
    });
  }
}