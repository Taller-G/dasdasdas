// Application entry point
import { Article } from '../../domain/entities/article.js'
import { Author } from '../../domain/value-objects/author.js'
import { ArticleService } from '../../domain/services/article-service.js'
import { CreateArticleDTO } from '../../application/dtos/create-article-dto.js'
import { CreateArticleUseCase } from '../../application/use-cases/create-article-use-case.js'
import { GetArticleUseCase } from '../../application/use-cases/get-article-use-case.js'
import { ListArticlesUseCase } from '../../application/use-cases/list-articles-use-case.js'
import { LocalStorageArticleRepository } from '../../infrastructure/repositories/local-storage-article-repository.js'
import { UuidGenerator } from '../../infrastructure/services/uuid-generator.js'
import { ArticleController } from './controllers/article-controller.js'
import { ArticleView } from './views/article-view.js'

class App {
  constructor() {
    // Initialize infrastructure
    this.articleRepository = new LocalStorageArticleRepository()
    this.idGenerator = new UuidGenerator()
    this.articleService = new ArticleService()

    // Initialize use cases
    this.createArticleUseCase = new CreateArticleUseCase(
      this.articleRepository,
      this.articleService,
      this.idGenerator
    )
    this.getArticleUseCase = new GetArticleUseCase(
      this.articleRepository,
      this.articleService
    )
    this.listArticlesUseCase = new ListArticlesUseCase(
      this.articleRepository,
      this.articleService
    )

    // Initialize controller and view
    this.articleController = new ArticleController(
      this.createArticleUseCase,
      this.getArticleUseCase,
      this.listArticlesUseCase
    )
    this.articleView = new ArticleView()

    // Current state
    this.currentPage = 'articles'
    this.currentFilter = {}

    // Initialize
    this.init()
  }

  init() {
    this.setupEventListeners()
    this.loadInitialData()
    this.showPage('articles')
  }

  setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault()
        const page = e.target.dataset.page
        this.showPage(page)
      })
    })

    // Create article form
    this.articleView.createForm.addEventListener('submit', async (e) => {
      e.preventDefault()
      await this.handleCreateArticle(e.target)
    })

    // Article grid clicks
    this.articleView.articlesGrid.addEventListener('click', async (e) => {
      const articleCard = e.target.closest('.card')
      if (articleCard) {
        const articleId = articleCard.dataset.articleId
        await this.showArticleDetail(articleId)
      }
    })

    // Search input
    this.articleView.searchInput.addEventListener('input', (e) => {
      this.handleSearch(e.target.value)
    })

    // Tag filter
    this.articleView.tagFilter.addEventListener('change', (e) => {
      this.handleTagFilter(e.target.value)
    })

    // Back links
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-page]')) {
        e.preventDefault()
        const page = e.target.dataset.page
        this.showPage(page)
      }
    })
  }

  showPage(pageName) {
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active')
      if (link.dataset.page === pageName) {
        link.classList.add('active')
      }
    })

    // Show/hide pages
    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active')
    })
    document.getElementById(`${pageName}-page`).classList.add('active')

    this.currentPage = pageName

    // Refresh articles list when returning to articles page
    if (pageName === 'articles') {
      this.loadArticles()
    }
  }

  async loadInitialData() {
    // Create sample articles if none exist
    const result = await this.articleController.listArticles()
    if (result.success && result.data.length === 0) {
      await this.createSampleArticles()
    }
    this.loadArticles()
  }

  async createSampleArticles() {
    const sampleArticles = [
      {
        title: 'Getting Started with Clean Architecture',
        content: 'Clean Architecture is a software design philosophy that separates the elements of a design into ring levels. The main rule of clean architecture is that code dependencies can only move from the outer levels inward. Code on the inner layers can have no knowledge of functions on the outer layers.\n\nThe layers of Clean Architecture are:\n\n1. Domain Layer - Contains enterprise business rules\n2. Application Layer - Contains application business rules\n3. Infrastructure Layer - Contains frameworks and tools\n4. Interfaces Layer - Contains interface adapters\n\nThis separation of concerns makes the system more maintainable, testable, and flexible.',
        authorName: 'John Doe',
        authorEmail: 'john@example.com',
        authorBio: 'Software architect with 10+ years of experience in building scalable applications.',
        tags: ['architecture', 'clean-code', 'tutorial']
      },
      {
        title: 'Building Responsive Layouts with CSS Grid',
        content: 'CSS Grid Layout is a two-dimensional layout system for the web. It lets you lay content out in rows and columns, and has many features that make building complex layouts straightforward.\n\nKey concepts:\n- Grid Container: The element on which display: grid is applied\n- Grid Items: The children of the grid container\n- Grid Lines: The dividing lines that make up the structure of the grid\n- Grid Tracks: The space between two adjacent grid lines\n- Grid Cells: The space between two adjacent row and two adjacent column grid lines\n\nWith CSS Grid, you can create complex layouts that adapt to different screen sizes with minimal code.',
        authorName: 'Jane Smith',
        authorEmail: 'jane@example.com',
        authorBio: 'Frontend developer passionate about modern CSS and web standards.',
        tags: ['css', 'web-design', 'frontend']
      }
    ]

    for (const article of sampleArticles) {
      await this.articleController.createArticle(
        this.objectToFormData(article)
      )
    }
  }

  objectToFormData(obj) {
    const formData = new FormData()
    Object.keys(obj).forEach(key => {
      formData.append(key, obj[key])
    })
    return formData
  }

  async loadArticles() {
    const result = await this.articleController.listArticles(this.currentFilter)
    if (result.success) {
      this.allArticles = result.data
      this.filterAndRenderArticles()
    } else {
      this.articleView.showError(result.error)
    }
  }

  filterAndRenderArticles() {
    let filtered = [...this.allArticles]

    // Apply search filter
    const searchTerm = this.articleView.searchInput.value.toLowerCase()
    if (searchTerm) {
      filtered = filtered.filter(article => 
        article.title.toLowerCase().includes(searchTerm) ||
        article.content.toLowerCase().includes(searchTerm) ||
        article.author.name.toLowerCase().includes(searchTerm)
      )
    }

    this.articleView.renderArticlesList(filtered)
  }

  async handleCreateArticle(form) {
    const formData = new FormData(form)
    const result = await this.articleController.createArticle(formData)

    if (result.success) {
      this.articleView.showSuccess('Article created successfully!')
      this.articleView.clearForm()
      this.showPage('articles')
    } else {
      this.articleView.showError(result.error)
    }
  }

  async showArticleDetail(articleId) {
    const result = await this.articleController.getArticle(articleId)
    if (result.success) {
      this.articleView.renderArticleDetail(result.data)
      this.showPage('article-detail')
    } else {
      this.articleView.showError(result.error)
    }
  }

  handleSearch(searchTerm) {
    this.filterAndRenderArticles()
  }

  async handleTagFilter(tag) {
    if (tag) {
      this.currentFilter = { tag }
    } else {
      this.currentFilter = {}
    }
    await this.loadArticles()
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new App()
})