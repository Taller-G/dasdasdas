/**
 * Page Renderer
 * Handles rendering pages to the DOM
 */
export class PageRenderer {
  constructor() {
    this.root = document.getElementById('app') || document.body;
  }

  renderPageList(pages) {
    const html = `
      <div class="page-list">
        <header class="site-header">
          <h1>dddddd</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/admin">Admin</a>
          </nav>
        </header>
        <main>
          <h2>Pages</h2>
          ${
            pages.length === 0
              ? '<p class="no-content">No pages published yet.</p>'
              : `
              <div class="page-grid">
                ${pages
                  .map(
                    page => `
                    <article class="page-card">
                      <h3><a href="/page/${page.slug}">${this.escapeHtml(
                      page.title
                    )}</a></h3>
                      <p>${this.escapeHtml(
                        page.metaDescription || page.content.substring(0, 150) + '...'
                      )}</p>
                      <time>${new Date(page.createdAt).toLocaleDateString()}</time>
                    </article>
                  `
                  )
                  .join('')}
              </div>
            `
          }
        </main>
      </div>
    `;
    this.root.innerHTML = html;
  }

  renderPage(page) {
    const html = `
      <div class="page-view">
        <header class="site-header">
          <h1><a href="/">dddddd</a></h1>
          <nav>
            <a href="/">Home</a>
            <a href="/admin">Admin</a>
          </nav>
        </header>
        <article>
          <header class="page-header">
            <h1>${this.escapeHtml(page.title)}</h1>
            <div class="page-meta">
              <time>Published: ${new Date(
                page.updatedAt
              ).toLocaleDateString()}</time>
            </div>
          </header>
          <div class="page-content">
            ${this.renderContent(page.content)}
          </div>
        </article>
      </div>
    `;
    this.root.innerHTML = html;
  }

  renderAdmin() {
    const html = `
      <div class="admin">
        <header class="site-header">
          <h1>Admin - dddddd</h1>
          <nav>
            <a href="/">View Site</a>
            <a href="/admin/pages">Manage Pages</a>
          </nav>
        </header>
        <main>
          <h2>Administration</h2>
          <div class="admin-menu">
            <a href="/admin/pages" class="admin-link">Manage Pages</a>
            <a href="/admin/pages/new" class="admin-link">Create New Page</a>
          </div>
        </main>
      </div>
    `;
    this.root.innerHTML = html;
  }

  renderAdminPageList(pages) {
    const html = `
      <div class="admin">
        <header class="site-header">
          <h1>Manage Pages</h1>
          <nav>
            <a href="/">View Site</a>
            <a href="/admin">Admin Home</a>
            <a href="/admin/pages/new">New Page</a>
          </nav>
        </header>
        <main>
          <table class="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Slug</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${pages
                .map(
                  page => `
                  <tr>
                    <td>${this.escapeHtml(page.title)}</td>
                    <td>${this.escapeHtml(page.slug)}</td>
                    <td>${page.isPublished ? 'Published' : 'Draft'}</td>
                    <td>${new Date(page.createdAt).toLocaleDateString()}</td>
                    <td>
                      <a href="/page/${page.slug}">View</a>
                      ${
                        !page.isPublished
                          ? `<button data-action="publish" data-id="${page.id}">Publish</button>`
                          : ''
                      }
                    </td>
                  </tr>
                `
                )
                .join('')}
            </tbody>
          </table>
        </main>
      </div>
    `;
    this.root.innerHTML = html;
    this.attachAdminHandlers();
  }

  renderPageForm() {
    const html = `
      <div class="admin">
        <header class="site-header">
          <h1>Create New Page</h1>
          <nav>
            <a href="/admin">Admin Home</a>
            <a href="/admin/pages">Back to Pages</a>
          </nav>
        </header>
        <main>
          <form id="page-form" class="page-form">
            <div class="form-group">
              <label for="title">Title</label>
              <input type="text" id="title" name="title" required>
            </div>
            <div class="form-group">
              <label for="slug">Slug (optional)</label>
              <input type="text" id="slug" name="slug" pattern="[a-z0-9-]+">
            </div>
            <div class="form-group">
              <label for="content">Content</label>
              <textarea id="content" name="content" rows="10" required></textarea>
            </div>
            <div class="form-group">
              <label for="metaDescription">Meta Description</label>
              <textarea id="metaDescription" name="metaDescription" rows="2"></textarea>
            </div>
            <div class="form-group">
              <label for="metaKeywords">Meta Keywords (comma-separated)</label>
              <input type="text" id="metaKeywords" name="metaKeywords">
            </div>
            <button type="submit">Create Page</button>
          </form>
        </main>
      </div>
    `;
    this.root.innerHTML = html;
    this.attachFormHandlers();
  }

  renderError(message) {
    const html = `
      <div class="error-page">
        <header class="site-header">
          <h1><a href="/">dddddd</a></h1>
        </header>
        <main>
          <h2>Error</h2>
          <p>${this.escapeHtml(message)}</p>
          <a href="/">Return to Home</a>
        </main>
      </div>
    `;
    this.root.innerHTML = html;
  }

  renderContent(content) {
    // Simple content rendering - in a real app, you might use a markdown parser
    return content
      .split('\n\n')
      .map(paragraph => `<p>${this.escapeHtml(paragraph)}</p>`)
      .join('');
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  attachAdminHandlers() {
    // Handle publish buttons
    document.querySelectorAll('[data-action="publish"]').forEach(button => {
      button.addEventListener('click', async event => {
        const pageId = event.target.dataset.id;
        // In a real app, this would call the publish use case
        alert(`Publishing page ${pageId}`);
      });
    });
  }

  attachFormHandlers() {
    const form = document.getElementById('page-form');
    if (form) {
      form.addEventListener('submit', async event => {
        event.preventDefault();
        const formData = new FormData(form);
        const data = {
          title: formData.get('title'),
          slug: formData.get('slug'),
          content: formData.get('content'),
          metaDescription: formData.get('metaDescription'),
          metaKeywords: formData
            .get('metaKeywords')
            .split(',')
            .map(k => k.trim())
            .filter(k => k),
        };

        // In a real app, this would call the create page use case
        alert('Page created successfully!');
        window.location.href = '/admin/pages';
      });
    }
  }
}