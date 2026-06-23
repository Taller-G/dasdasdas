/**
 * Article View
 * Handles DOM manipulation for article-related UI
 */
export class ArticleView {
  constructor() {
    this.articlesGrid = document.getElementById('articles-grid')
    this.emptyState = document.getElementById('empty-state')
    this.articleDetail = document.getElementById('article-detail')
    this.createForm = document.getElementById('create-article-form')
    this.searchInput = document.getElementById('search-input')
    this.tagFilter = document.getElementById('tag-filter')
  }

  renderArticlesList(articles) {
    if (articles.length === 0) {
      this.articlesGrid.style.display = 'none'
      this.emptyState.style.display = 'block'
      return
    }

    this.articlesGrid.style.display = 'grid'
    this.emptyState.style.display = 'none'

    this.articlesGrid.innerHTML = articles.map(article => `
      <article class="card" data-article-id="${article.id}">
        <div class="card-body">
          <h3 class="card-title">${this.escapeHtml(article.title)}</h3>
          <p class="card-text">${this.escapeHtml(article.summary || article.content.substring(0, 150) + '...')}</p>
          <div class="card-meta">
            <span class="article-meta-item">
              <strong>By:</strong> ${this.escapeHtml(article.author.name)}
            </span>
            <span class="article-meta-item">
              <strong>Published:</strong> ${this.formatDate(article.publishedDate)}
            </span>
            ${article.readingTime ? `
              <span class="article-meta-item">
                <strong>Reading time:</strong> ${article.readingTime.minutes} min
              </span>
            ` : ''}
          </div>
          ${article.tags.length > 0 ? `
            <ul class="tag-list mt-3">
              ${article.tags.map(tag => `
                <li><span class="tag">${this.escapeHtml(tag)}</span></li>
              `).join('')}
            </ul>
          ` : ''}
        </div>
      </article>
    `).join('')

    // Update tag filter options
    this.updateTagFilter(articles)
  }

  renderArticleDetail(article) {
    this.articleDetail.innerHTML = `
      <a href="#" class="back-link" data-page="articles">← Back to articles</a>
      
      <header class="article-header">
        <h1>${this.escapeHtml(article.title)}</h1>
        <div class="card-meta">
          <span class="article-meta-item">
            <strong>Author:</strong> ${this.escapeHtml(article.author.name)}
          </span>
          <span class="article-meta-item">
            <strong>Email:</strong> 
            <a href="mailto:${this.escapeHtml(article.author.email)}">${this.escapeHtml(article.author.email)}</a>
          </span>
          <span class="article-meta-item">
            <strong>Published:</strong> ${this.formatDate(article.publishedDate)}
          </span>
          ${article.readingTime ? `
            <span class="article-meta-item">
              <strong>Reading time:</strong> ${article.readingTime.minutes} min (${article.readingTime.wordCount} words)
            </span>
          ` : ''}
        </div>
        ${article.tags.length > 0 ? `
          <ul class="tag-list mt-3">
            ${article.tags.map(tag => `
              <li><span class="tag">${this.escapeHtml(tag)}</span></li>
            `).join('')}
          </ul>
        ` : ''}
      </header>
      
      <div class="article-content">
        ${this.escapeHtml(article.content).replace(/\n/g, '<br>')}
      </div>
      
      ${article.author.bio ? `
        <footer class="article-footer">
          <h4>About the Author</h4>
          <p>${this.escapeHtml(article.author.bio)}</p>
        </footer>
      ` : ''}
    `
  }

  updateTagFilter(articles) {
    const allTags = new Set()
    articles.forEach(article => {
      article.tags.forEach(tag => allTags.add(tag))
    })

    const currentValue = this.tagFilter.value
    this.tagFilter.innerHTML = '<option value="">All Tags</option>' +
      Array.from(allTags).sort().map(tag => 
        `<option value="${this.escapeHtml(tag)}">${this.escapeHtml(tag)}</option>`
      ).join('')
    
    this.tagFilter.value = currentValue
  }

  showError(message) {
    alert(`Error: ${message}`)
  }

  showSuccess(message) {
    alert(message)
  }

  clearForm() {
    this.createForm.reset()
  }

  formatDate(dateString) {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    })
  }

  escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }
    return text.replace(/[&<>"']/g, m => map[m])
  }
}