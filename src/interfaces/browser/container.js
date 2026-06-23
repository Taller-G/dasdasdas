/**
 * Dependency Injection Container
 * Manages application dependencies
 */

// Domain
import { SlugGenerator } from '../../domain/services/SlugGenerator.js';

// Application
import { CreatePageUseCase } from '../../application/use-cases/CreatePageUseCase.js';
import { GetPageUseCase } from '../../application/use-cases/GetPageUseCase.js';
import { ListPagesUseCase } from '../../application/use-cases/ListPagesUseCase.js';
import { PublishPageUseCase } from '../../application/use-cases/PublishPageUseCase.js';

// Infrastructure
import { FilePageRepository } from '../../infrastructure/repositories/FilePageRepository.js';
import { UuidGenerator } from '../../infrastructure/services/UuidGenerator.js';

// Interfaces
import { PageController } from '../controllers/PageController.js';

export class Container {
  constructor() {
    // Initialize services
    this.services = {};
    this.setupServices();
  }

  setupServices() {
    // Infrastructure services
    this.services.pageRepository = new FilePageRepository();
    this.services.idGenerator = new UuidGenerator();

    // Domain services
    this.services.slugGenerator = new SlugGenerator();

    // Use cases
    this.services.createPageUseCase = new CreatePageUseCase(
      this.services.pageRepository,
      this.services.slugGenerator,
      this.services.idGenerator
    );

    this.services.getPageUseCase = new GetPageUseCase(
      this.services.pageRepository
    );

    this.services.listPagesUseCase = new ListPagesUseCase(
      this.services.pageRepository
    );

    this.services.publishPageUseCase = new PublishPageUseCase(
      this.services.pageRepository
    );

    // Controllers
    this.services.pageController = new PageController({
      createPageUseCase: this.services.createPageUseCase,
      getPageUseCase: this.services.getPageUseCase,
      listPagesUseCase: this.services.listPagesUseCase,
      publishPageUseCase: this.services.publishPageUseCase,
    });
  }

  getPageController() {
    return this.services.pageController;
  }

  getPageRepository() {
    return this.services.pageRepository;
  }

  getSlugGenerator() {
    return this.services.slugGenerator;
  }
}