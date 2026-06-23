/**
 * SlugGenerator Domain Service
 * Generates URL-friendly slugs from text
 */
export class SlugGenerator {
  /**
   * Generates a slug from text
   * @param {string} text - The text to convert
   * @returns {string} The generated slug
   */
  generate(text) {
    if (!text || typeof text !== 'string') {
      throw new Error('Text must be a non-empty string');
    }

    return text
      .toLowerCase()
      .trim()
      .normalize('NFD') // Normalize unicode characters
      .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
      .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
      .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
  }

  /**
   * Generates a unique slug by appending a number if needed
   * @param {string} baseSlug - The base slug
   * @param {Function} existsChecker - Function to check if slug exists
   * @returns {Promise<string>} The unique slug
   */
  async generateUnique(baseSlug, existsChecker) {
    let slug = baseSlug;
    let counter = 1;

    while (await existsChecker(slug)) {
      slug = `${baseSlug}-${counter}`;
      counter++;

      // Prevent infinite loops
      if (counter > 1000) {
        throw new Error('Unable to generate unique slug');
      }
    }

    return slug;
  }

  /**
   * Validates if a string is a valid slug
   * @param {string} slug - The slug to validate
   * @returns {boolean} True if valid, false otherwise
   */
  isValid(slug) {
    if (!slug || typeof slug !== 'string') {
      return false;
    }

    const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
    return slugRegex.test(slug) && slug.length <= 200;
  }

  /**
   * Sanitizes an existing slug
   * @param {string} slug - The slug to sanitize
   * @returns {string} The sanitized slug
   */
  sanitize(slug) {
    if (!slug || typeof slug !== 'string') {
      throw new Error('Slug must be a non-empty string');
    }

    const sanitized = slug
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-]/g, '-') // Replace invalid characters with hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
      .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens

    if (!sanitized) {
      throw new Error('Slug cannot be empty after sanitization');
    }

    return sanitized;
  }
}