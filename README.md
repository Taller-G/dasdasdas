# dddddd

A production-ready HTML/CSS project built with Clean Architecture principles.

## Description

This project demonstrates a clean architecture implementation for a modern HTML/CSS application. It separates business logic, application orchestration, infrastructure concerns, and presentation layers to create a maintainable and scalable codebase.

## Architecture

This project follows Clean Architecture principles with four distinct layers:

### Domain Layer (`src/domain/`)
- **Purpose**: Core business entities and rules
- **Contains**: Entities, Value Objects, Domain Services, Repository Interfaces
- **Dependencies**: None (pure business logic)

### Application Layer (`src/application/`)
- **Purpose**: Use cases and application orchestration
- **Contains**: Use Cases, DTOs, Application Services
- **Dependencies**: Domain layer only

### Infrastructure Layer (`src/infrastructure/`)
- **Purpose**: External service implementations
- **Contains**: Repository implementations, Storage adapters, External API clients
- **Dependencies**: Domain and Application layers

### Interfaces Layer (`src/interfaces/`)
- **Purpose**: User interaction points
- **Contains**: Web pages, Controllers, Static assets
- **Dependencies**: Application layer only

## Project Structure

```
dddddd/
├── src/
│   ├── domain/           # Business entities and rules
│   ├── application/      # Use cases and DTOs
│   ├── infrastructure/   # External service implementations
│   └── interfaces/       # Web interface and assets
├── dist/                 # Production build output
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dddddd
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Building for Production

Create an optimized production build:
```bash
npm run build
```

The production files will be generated in the `dist/` directory.

### Running Tests

```bash
npm test
```

### Linting

```bash
npm run lint
```

## Features

- Clean Architecture implementation
- Modern CSS with CSS Grid and Flexbox
- Mobile-responsive design
- Semantic HTML5 structure
- CSS custom properties for theming
- Modular CSS organization
- Example domain entities and use cases
- Development server with live reload
- Production build optimization

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Follow the clean architecture principles
2. Place code in the appropriate layer
3. Ensure all tests pass
4. Follow the existing code style

## License

ISC