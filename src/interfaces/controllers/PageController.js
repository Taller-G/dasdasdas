/**
 * Page Controller
 * Handles page-related HTTP requests
 */
export class PageController {
  constructor({
    createPageUseCase,
    getPageUseCase,
    listPagesUseCase,
    publishPageUseCase,
  }) {
    this.createPageUseCase = createPageUseCase;
    this.getPageUseCase = getPageUseCase;
    this.listPagesUseCase = listPagesUseCase;
    this.publishPageUseCase = publishPageUseCase;
  }

  /**
   * Creates a new page
   */
  async create(request) {
    try {
      const { title, content, slug, metaDescription, metaKeywords } =
        request.body;

      // Basic validation
      if (!title || !content) {
        return {
          status: 400,
          body: {
            error: 'Title and content are required',
          },
        };
      }

      const result = await this.createPageUseCase.execute({
        title,
        content,
        slug,
        metaDescription,
        metaKeywords,
      });

      return {
        status: 201,
        body: result,
      };
    } catch (error) {
      return {
        status: 400,
        body: {
          error: error.message,
        },
      };
    }
  }

  /**
   * Gets a page by ID or slug
   */
  async get(request) {
    try {
      const { id, slug } = request.params;

      const result = await this.getPageUseCase.execute({ id, slug });

      if (!result) {
        return {
          status: 404,
          body: {
            error: 'Page not found',
          },
        };
      }

      return {
        status: 200,
        body: result,
      };
    } catch (error) {
      return {
        status: 400,
        body: {
          error: error.message,
        },
      };
    }
  }

  /**
   * Lists pages with pagination
   */
  async list(request) {
    try {
      const {
        isPublished,
        limit = 10,
        offset = 0,
      } = request.query;

      const result = await this.listPagesUseCase.execute({
        isPublished:
          isPublished === undefined
            ? undefined
            : isPublished === 'true',
        limit: parseInt(limit),
        offset: parseInt(offset),
      });

      return {
        status: 200,
        body: result,
      };
    } catch (error) {
      return {
        status: 400,
        body: {
          error: error.message,
        },
      };
    }
  }

  /**
   * Publishes a page
   */
  async publish(request) {
    try {
      const { id } = request.params;

      if (!id) {
        return {
          status: 400,
          body: {
            error: 'Page ID is required',
          },
        };
      }

      const result = await this.publishPageUseCase.execute(id);

      return {
        status: 200,
        body: result,
      };
    } catch (error) {
      if (error.message === 'Page not found') {
        return {
          status: 404,
          body: {
            error: error.message,
          },
        };
      }

      return {
        status: 400,
        body: {
          error: error.message,
        },
      };
    }
  }
}