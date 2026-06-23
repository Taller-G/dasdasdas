/**
 * Page Entity
 * Represents a web page with its content and metadata
 */
export class Page {
  constructor({
    id,
    title,
    slug,
    content,
    metaDescription,
    metaKeywords,
    createdAt,
    updatedAt,
    isPublished = false,
  }) {
    // Validate required fields
    if (!title || typeof title !== 'string' || title.trim().length === 0) {
      throw new Error('Page title is required and must be a non-empty string');
    }

    if (!slug || typeof slug !== 'string' || !this.isValidSlug(slug)) {
      throw new Error('Page slug is required and must be a valid URL slug');
    }

    if (!content || typeof content !== 'string') {
      throw new Error('Page content is required and must be a string');
    }

    // Set properties
    this.id = id;
    this.title = title.trim();
    this.slug = slug.toLowerCase().trim();
    this.content = content;
    this.metaDescription = metaDescription || '';
    this.metaKeywords = metaKeywords || [];
    this.createdAt = createdAt || new Date();
    this.updatedAt = updatedAt || new Date();
    this.isPublished = isPublished;
  }

  /**
   * Validates if a string is a valid URL slug
   */
  isValidSlug(slug) {
    const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
    return slugRegex.test(slug);
  }

  /**
   * Publishes the page
   */
  publish() {
    if (this.isPublished) {
      throw new Error('Page is already published');
    }
    this.isPublished = true;
    this.updatedAt = new Date();
  }

  /**
   * Unpublishes the page
   */
  unpublish() {
    if (!this.isPublished) {
      throw new Error('Page is already unpublished');
    }
    this.isPublished = false;
    this.updatedAt = new Date();
  }

  /**
   * Updates the page content
   */
  updateContent(content) {
    if (!content || typeof content !== 'string') {
      throw new Error('Content must be a non-empty string');
    }
    this.content = content;
    this.updatedAt = new Date();
  }

  /**
   * Updates the page metadata
   */
  updateMetadata({ title, metaDescription, metaKeywords }) {
    if (title !== undefined) {
      if (!title || typeof title !== 'string' || title.trim().length === 0) {
        throw new Error('Title must be a non-empty string');
      }
      this.title = title.trim();
    }

    if (metaDescription !== undefined) {
      this.metaDescription = metaDescription || '';
    }

    if (metaKeywords !== undefined) {
      if (!Array.isArray(metaKeywords)) {
        throw new Error('Meta keywords must be an array');
      }
      this.metaKeywords = metaKeywords;
    }

    this.updatedAt = new Date();
  }

  /**
   * Converts the page to a plain object
   */
  toObject() {
    return {
      id: this.id,
      title: this.title,
      slug: this.slug,
      content: this.content,
      metaDescription: this.metaDescription,
      metaKeywords: [...this.metaKeywords],
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      isPublished: this.isPublished,
    };
  }
}