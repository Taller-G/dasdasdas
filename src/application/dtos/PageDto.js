/**
 * Page Data Transfer Objects
 */

export class CreatePageDto {
  constructor({ title, content, slug, metaDescription, metaKeywords }) {
    this.title = title;
    this.content = content;
    this.slug = slug;
    this.metaDescription = metaDescription;
    this.metaKeywords = metaKeywords;
  }
}

export class UpdatePageDto {
  constructor({
    id,
    title,
    content,
    slug,
    metaDescription,
    metaKeywords,
    isPublished,
  }) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.slug = slug;
    this.metaDescription = metaDescription;
    this.metaKeywords = metaKeywords;
    this.isPublished = isPublished;
  }
}

export class PageResponseDto {
  constructor({
    id,
    title,
    slug,
    content,
    metaDescription,
    metaKeywords,
    createdAt,
    updatedAt,
    isPublished,
  }) {
    this.id = id;
    this.title = title;
    this.slug = slug;
    this.content = content;
    this.metaDescription = metaDescription;
    this.metaKeywords = metaKeywords;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.isPublished = isPublished;
  }

  static fromDomain(page) {
    return new PageResponseDto({
      id: page.id,
      title: page.title,
      slug: page.slug,
      content: page.content,
      metaDescription: page.metaDescription,
      metaKeywords: page.metaKeywords,
      createdAt: page.createdAt,
      updatedAt: page.updatedAt,
      isPublished: page.isPublished,
    });
  }
}

export class PageListDto {
  constructor({ pages, total, limit, offset }) {
    this.pages = pages;
    this.total = total;
    this.limit = limit;
    this.offset = offset;
  }
}

export class PageQueryDto {
  constructor({ isPublished, limit = 10, offset = 0 }) {
    this.isPublished = isPublished;
    this.limit = Math.min(limit, 100); // Max 100 per request
    this.offset = Math.max(offset, 0);
  }
}