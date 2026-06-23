import { Page } from './Page.js';

describe('Page Entity', () => {
  const validPageData = {
    id: '123',
    title: 'Test Page',
    slug: 'test-page',
    content: 'This is test content',
    metaDescription: 'Test description',
    metaKeywords: ['test', 'page'],
  };

  describe('constructor', () => {
    test('creates a valid page with all properties', () => {
      const page = new Page(validPageData);

      expect(page.id).toBe(validPageData.id);
      expect(page.title).toBe(validPageData.title);
      expect(page.slug).toBe(validPageData.slug);
      expect(page.content).toBe(validPageData.content);
      expect(page.metaDescription).toBe(validPageData.metaDescription);
      expect(page.metaKeywords).toEqual(validPageData.metaKeywords);
      expect(page.isPublished).toBe(false);
      expect(page.createdAt).toBeInstanceOf(Date);
      expect(page.updatedAt).toBeInstanceOf(Date);
    });

    test('throws error when title is missing', () => {
      const invalidData = { ...validPageData, title: '' };
      expect(() => new Page(invalidData)).toThrow(
        'Page title is required and must be a non-empty string'
      );
    });

    test('throws error when slug is invalid', () => {
      const invalidData = { ...validPageData, slug: 'Invalid Slug!' };
      expect(() => new Page(invalidData)).toThrow(
        'Page slug is required and must be a valid URL slug'
      );
    });

    test('throws error when content is missing', () => {
      const invalidData = { ...validPageData, content: null };
      expect(() => new Page(invalidData)).toThrow(
        'Page content is required and must be a string'
      );
    });
  });

  describe('publish', () => {
    test('publishes an unpublished page', () => {
      const page = new Page(validPageData);
      const originalUpdatedAt = page.updatedAt;

      // Wait a bit to ensure time difference
      setTimeout(() => {
        page.publish();
        expect(page.isPublished).toBe(true);
        expect(page.updatedAt).not.toBe(originalUpdatedAt);
      }, 10);
    });

    test('throws error when publishing already published page', () => {
      const page = new Page({ ...validPageData, isPublished: true });
      expect(() => page.publish()).toThrow('Page is already published');
    });
  });

  describe('unpublish', () => {
    test('unpublishes a published page', () => {
      const page = new Page({ ...validPageData, isPublished: true });
      page.unpublish();
      expect(page.isPublished).toBe(false);
    });

    test('throws error when unpublishing already unpublished page', () => {
      const page = new Page(validPageData);
      expect(() => page.unpublish()).toThrow('Page is already unpublished');
    });
  });

  describe('updateContent', () => {
    test('updates page content', () => {
      const page = new Page(validPageData);
      const newContent = 'Updated content';
      page.updateContent(newContent);
      expect(page.content).toBe(newContent);
    });

    test('throws error when content is invalid', () => {
      const page = new Page(validPageData);
      expect(() => page.updateContent('')).toThrow(
        'Content must be a non-empty string'
      );
    });
  });

  describe('isValidSlug', () => {
    test('validates correct slugs', () => {
      const page = new Page(validPageData);
      expect(page.isValidSlug('valid-slug')).toBe(true);
      expect(page.isValidSlug('another-valid-slug-123')).toBe(true);
      expect(page.isValidSlug('simple')).toBe(true);
    });

    test('rejects invalid slugs', () => {
      const page = new Page(validPageData);
      expect(page.isValidSlug('Invalid Slug')).toBe(false);
      expect(page.isValidSlug('slug_with_underscore')).toBe(false);
      expect(page.isValidSlug('UPPERCASE')).toBe(false);
      expect(page.isValidSlug('slug-')).toBe(false);
      expect(page.isValidSlug('-slug')).toBe(false);
    });
  });
});