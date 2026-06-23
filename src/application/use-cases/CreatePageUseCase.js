import { Page } from '../../domain/entities/Page.js';
import { PageResponseDto } from '../dtos/PageDto.js';

/**
 * Create Page Use Case
 * Creates a new page with the provided data
 */
export class CreatePageUseCase {
  constructor(pageRepository, slugGenerator, idGenerator) {
    this.pageRepository = pageRepository;
    this.slugGenerator = slugGenerator;
    this.idGenerator = idGenerator;
  }

  /**
   * Executes the use case
   * @param {CreatePageDto} dto - The page creation data
   * @returns {Promise<PageResponseDto>} The created page
   */
  async execute(dto) {
    // Generate slug if not provided
    let slug = dto.slug;
    if (!slug) {
      slug = this.slugGenerator.generate(dto.title);
    }

    // Ensure slug is unique
    const slugExists = await this.pageRepository.slugExists(slug);
    if (slugExists) {
      slug = await this.slugGenerator.generateUnique(
        slug,
        existingSlug => this.pageRepository.slugExists(existingSlug)
      );
    }

    // Create the page entity
    const page = new Page({
      id: this.idGenerator.generate(),
      title: dto.title,
      slug: slug,
      content: dto.content,
      metaDescription: dto.metaDescription,
      metaKeywords: dto.metaKeywords || [],
      createdAt: new Date(),
      updatedAt: new Date(),
      isPublished: false, // Pages start as drafts
    });

    // Save to repository
    const savedPage = await this.pageRepository.save(page);

    // Return as DTO
    return PageResponseDto.fromDomain(savedPage);
  }
}