/**
 * Browser Application Entry Point
 * Sets up the application and handles client-side routing
 */

// Import styles
import '../../../public/css/main.css';

// Import dependencies
import { Container } from './container.js';
import { Router } from './router.js';
import { PageRenderer } from './page-renderer.js';

class App {
  constructor() {
    this.container = new Container();
    this.router = new Router();
    this.renderer = new PageRenderer();
  }

  async init() {
    // Set up routes
    this.setupRoutes();

    // Handle initial route
    await this.handleRoute();

    // Handle browser navigation
    window.addEventListener('popstate', () => this.handleRoute());

    // Handle link clicks
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="/"]');
      if (link) {
        event.preventDefault();
        this.navigate(link.getAttribute('href'));
      }
    });
  }

  setupRoutes() {
    // Home page
    this.router.add('/', async () => {
      const controller = this.container.getPageController();
      const response = await controller.list({
        query: { isPublished: 'true', limit: 10 },
      });

      if (response.status === 200) {
        this.renderer.renderPageList(response.body.pages);
      } else {
        this.renderer.renderError(response.body.error);
      }
    });

    // View page
    this.router.add('/page/:slug', async params => {
      const controller = this.container.getPageController();
      const response = await controller.get({
        params: { slug: params.slug },
      });

      if (response.status === 200) {
        this.renderer.renderPage(response.body);
      } else {
        this.renderer.renderError('Page not found');
      }
    });

    // Admin pages
    this.router.add('/admin', () => {
      this.renderer.renderAdmin();
    });

    this.router.add('/admin/pages', async () => {
      const controller = this.container.getPageController();
      const response = await controller.list({
        query: { limit: 20 },
      });

      if (response.status === 200) {
        this.renderer.renderAdminPageList(response.body.pages);
      } else {
        this.renderer.renderError(response.body.error);
      }
    });

    this.router.add('/admin/pages/new', () => {
      this.renderer.renderPageForm();
    });
  }

  async handleRoute() {
    const path = window.location.pathname;
    const handler = this.router.match(path);

    if (handler) {
      await handler();
    } else {
      this.renderer.renderError('Page not found');
    }
  }

  navigate(path) {
    window.history.pushState({}, '', path);
    this.handleRoute();
  }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    app.init();
  });
} else {
  const app = new App();
  app.init();
}

export { App };