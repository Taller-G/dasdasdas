import { CreatePageUseCase } from './CreatePageUseCase.js';
import { CreatePageDto } from '../dtos/PageDto.js';

describe('CreatePageUseCase', () => {
  let useCase;
  let mockPageRepository;
  let mockSlugGenerator;
  let mockIdGenerator;

  beforeEach(() => {
    // Create mocks
    mockPageRepository = {
      slugExists: jest.fn(),
      save: jest.fn(),
    };

    mockSlugGenerator = {
      generate: jest.fn(),
      generateUnique: jest.fn(),
    };

    mockIdGenerator = {
      generate: jest.fn(),
    };

    useCase = new CreatePageUseCase(
      mockPageRepository,
      mockSlugGenerator,
      mockIdGenerator
    );
  });

  test('creates a page with provided slug', async () => {
    const dto = new CreatePageDto({
      title: 'Test Page',
      content: 'Test content',
      slug: 'test-page',
      metaDescription: 'Test description',
      metaKeywords: ['test'],
    });

    mockIdGenerator.generate.mockReturnValue('generated-id');
    mockPageRepository.slugExists.mockResolvedValue(false);
    mockPageRepository.save.mockImplementation(page => Promise.resolve(page));

    const result = await useCase.execute(dto);

    expect(result).toBeDefined();
    expect(result.title).toBe(dto.title);
    expect(result.slug).toBe(dto.slug);
    expect(result.content).toBe(dto.content);
    expect(result.isPublished).toBe(false);
    expect(mockPageRepository.slugExists).toHaveBeenCalledWith('test-page');
    expect(mockPageRepository.save).toHaveBeenCalled();
  });

  test('generates slug when not provided', async () => {
    const dto = new CreatePageDto({
      title: 'Test Page',
      content: 'Test content',
    });

    mockIdGenerator.generate.mockReturnValue('generated-id');
    mockSlugGenerator.generate.mockReturnValue('test-page');
    mockPageRepository.slugExists.mockResolvedValue(false);
    mockPageRepository.save.mockImplementation(page => Promise.resolve(page));

    const result = await useCase.execute(dto);

    expect(result.slug).toBe('test-page');
    expect(mockSlugGenerator.generate).toHaveBeenCalledWith('Test Page');
  });

  test('generates unique slug when slug already exists', async () => {
    const dto = new CreatePageDto({
      title: 'Test Page',
      content: 'Test content',
      slug: 'test-page',
    });

    mockIdGenerator.generate.mockReturnValue('generated-id');
    mockPageRepository.slugExists.mockResolvedValue(true);
    mockSlugGenerator.generateUnique.mockResolvedValue('test-page-1');
    mockPageRepository.save.mockImplementation(page => Promise.resolve(page));

    const result = await useCase.execute(dto);

    expect(result.slug).toBe('test-page-1');
    expect(mockSlugGenerator.generateUnique).toHaveBeenCalled();
  });
});