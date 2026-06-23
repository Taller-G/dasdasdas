# dddddd

A production-ready HTML/CSS project built with Clean Architecture principles.

## Description

This project demonstrates a clean, maintainable HTML/CSS application structure that separates business logic from presentation concerns. It follows Clean Architecture principles to ensure testability, maintainability, and scalability.

## Clean Architecture Layers

This project follows Clean Architecture with four distinct layers:

### Domain Layer (`src/domain/`)
- Contains business entities, value objects, and domain services
- Defines repository interfaces (contracts) that other layers implement
- Has zero dependencies on external frameworks or libraries
- Example: `Page` entity, `PageRepository` interface

### Application Layer (`src/application/`)
- Contains use cases that orchestrate business operations
- Defines DTOs (Data Transfer Objects) for input/output
- Depends only on the domain layer
- Example: `GetPageUseCase`, `CreatePageUseCase`

### Infrastructure Layer (`src/infrastructure/`)
- Implements the interfaces defined in domain/application layers
- Handles all external I/O (file system, APIs, databases)
- Contains concrete implementations of repositories
- Example: `FilePageRepository` implementation

### Interfaces Layer (`src/interfaces/`)
- Contains all entry points to the application
- Handles HTTP requests, CLI commands, or browser events
- Thin controllers that delegate to use cases
- Example: `PageController`, browser entry point

## Project Structure

```
dddddd/
├── src/
│   ├── domain/          # Business entities and rules
│   ├── application/     # Use cases and application logic
│   ├── infrastructure/  # External dependencies and implementations
│   └── interfaces/      # Controllers and entry points
├── public/              # Static assets (CSS, images, fonts)
├── dist/                # Build output
└── config/              # Configuration files
```

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dddddd
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Run tests**
   ```bash
   npm test
   ```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests
- `npm run lint` - Lint HTML and CSS files
- `npm run format` - Format code with Prettier

## Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS custom properties
- **JavaScript** - ES6+ modules for application logic
- **Vite** - Build tool and dev server
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Jest** - Testing framework

## Contributing

1. Follow the Clean Architecture principles
2. Place code in the appropriate layer
3. Write tests for new features
4. Follow the existing code style
5. Update documentation as needed

## License

MIT