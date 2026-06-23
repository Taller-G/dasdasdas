import { promises as fs } from 'fs';
import path from 'path';
import { Page } from '../../domain/entities/Page.js';
import { PageRepository } from '../../domain/repositories/PageRepository.js';

/**
 * File-based implementation of PageRepository
 * Stores pages as JSON files in the filesystem
 */
export class FilePageRepository extends PageRepository {
  constructor(dataPath = './data/pages') {
    super();
    this.dataPath = dataPath;
    this.indexFile = path.join(dataPath, '_index.json');
    this.ensureDataDirectory();
  }

  async ensureDataDirectory() {
    try {
      await fs.mkdir(this.dataPath, { recursive: true });
      try {
        await fs.access(this.indexFile);
      } catch {
        await this.saveIndex({});
      }
    } catch (error) {
      console.error('Failed to ensure data directory:', error);
    }
  }

  async loadIndex() {
    try {
      const data = await fs.readFile(this.indexFile, 'utf8');
      return JSON.parse(data);
    } catch {
      return {};
    }
  }

  async saveIndex(index) {
    await fs.writeFile(this.indexFile, JSON.stringify(index, null, 2));
  }

  async findById(id) {
    try {
      const filePath = path.join(this.dataPath, `${id}.json`);
      const data = await fs.readFile(filePath, 'utf8');
      const pageData = JSON.parse(data);
      return new Page({
        ...pageData,
        createdAt: new Date(pageData.createdAt),
        updatedAt: new Date(pageData.updatedAt),
      });
    } catch {
      return null;
    }
  }

  async findBySlug(slug) {
    const index = await this.loadIndex();
    const pageId = index[slug];
    
    if (!pageId) {
      return null;
    }

    return this.findById(pageId);
  }

  async findAll(options = {}) {
    const { isPublished, limit = 10, offset = 0 } = options;
    const files = await fs.readdir(this.dataPath);
    const pages = [];

    for (const file of files) {
      if (file === '_index.json') continue;
      
      try {
        const filePath = path.join(this.dataPath, file);
        const data = await fs.readFile(filePath, 'utf8');
        const pageData = JSON.parse(data);
        
        if (isPublished !== undefined && pageData.isPublished !== isPublished) {
          continue;
        }

        pages.push(
          new Page({
            ...pageData,
            createdAt: new Date(pageData.createdAt),
            updatedAt: new Date(pageData.updatedAt),
          })
        );
      } catch {
        // Skip invalid files
      }
    }

    // Sort by createdAt descending
    pages.sort((a, b) => b.createdAt - a.createdAt);

    // Apply pagination
    return pages.slice(offset, offset + limit);
  }

  async save(page) {
    const pageData = page.toObject();
    const filePath = path.join(this.dataPath, `${page.id}.json`);
    
    // Update slug index
    const index = await this.loadIndex();
    
    // Remove old slug if page slug changed
    for (const [slug, id] of Object.entries(index)) {
      if (id === page.id && slug !== page.slug) {
        delete index[slug];
      }
    }
    
    // Add new slug mapping
    index[page.slug] = page.id;
    
    // Save page and index
    await fs.writeFile(filePath, JSON.stringify(pageData, null, 2));
    await this.saveIndex(index);
    
    return page;
  }

  async deleteById(id) {
    try {
      const page = await this.findById(id);
      if (!page) {
        return false;
      }

      const filePath = path.join(this.dataPath, `${id}.json`);
      await fs.unlink(filePath);
      
      // Remove from index
      const index = await this.loadIndex();
      delete index[page.slug];
      await this.saveIndex(index);
      
      return true;
    } catch {
      return false;
    }
  }

  async count(criteria = {}) {
    const { isPublished } = criteria;
    const files = await fs.readdir(this.dataPath);
    let count = 0;

    for (const file of files) {
      if (file === '_index.json') continue;
      
      if (isPublished !== undefined) {
        try {
          const filePath = path.join(this.dataPath, file);
          const data = await fs.readFile(filePath, 'utf8');
          const pageData = JSON.parse(data);
          
          if (pageData.isPublished === isPublished) {
            count++;
          }
        } catch {
          // Skip invalid files
        }
      } else {
        count++;
      }
    }

    return count;
  }

  async slugExists(slug, excludeId = null) {
    const index = await this.loadIndex();
    const pageId = index[slug];
    
    if (!pageId) {
      return false;
    }
    
    if (excludeId && pageId === excludeId) {
      return false;
    }
    
    return true;
  }
}