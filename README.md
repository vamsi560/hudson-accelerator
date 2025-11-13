# PNC UI Accelerator

A modern Angular 20 application built with clean architecture principles, featuring dynamic page rendering and a comprehensive design system.

## 🚀 Features

- **Clean Architecture**: Organized code structure for maintainability and scalability
- **Standalone Components**: Modern Angular architecture
- **Zoneless Change Detection**: Using `@angular/core/rxjs-interop`
- **State Management**: Angular Signals for reactive state handling
- **Server-Side Rendering**: Angular Universal integration
- **Design System**: Custom design tokens with SCSS
- **Dynamic Page Rendering**: JSON-driven page composition
- **Modern Development**: TypeScript strict mode, ESLint, and Prettier

## 📁 Project Structure

```
pnc-ui-accelerator/
├── src/
│   ├── app/
│   │   ├── core/               # Application-wide services, guards, and interceptors
│   │   │   ├── guards/         # Route guards
│   │   │   ├── interceptors/   # HTTP interceptors
│   │   │   ├── services/       # Core services
│   │   │   └── layout/         # Main layout components
│   │   │
│   │   ├── features/          # Feature modules
│   │   │   ├── home/          # Home feature
│   │   │   ├── policies/      # Policies feature
│   │   │   ├── claims/        # Claims feature
│   │   │   └── submissions/   # Submissions feature
│   │   │
│   │   ├── common/           # Shared resources
│   │   │   ├── components/   # Reusable components
│   │   │   ├── directives/   # Custom directives
│   │   │   └── pipes/        # Custom pipes
│   │   │
│   │   ├── app.component.ts  # Root component
│   │   ├── app.config.ts     # App configuration
│   │   └── app.routes.ts     # Root routing
│   │
│   ├── design-tokens/        # Design system tokens
│   │   └── _tokens.scss      # Design variables
│   │
│   ├── renderer/            # Dynamic page rendering engine
│   │   └── page-renderer.service.ts
│   │
│   ├── assets/
│   │   └── json-pages/     # Dynamic page definitions
│   │
│   ├── main.ts            # Application entry point
│   └── styles.scss        # Global styles
│
├── package.json          # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── .eslintrc.json      # ESLint configuration
└── .prettierrc         # Prettier configuration
```

## 🛠️ Setup Requirements

- Node.js version 20.19.0 or higher
- npm 8.0.0 or higher

## 📥 Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run start
   ```

3. For production build with SSR:
   ```bash
   npm run build:ssr
   npm run serve:ssr
   ```

## 🎨 Design System

The project uses a comprehensive design system implemented through SCSS tokens:

- Colors
- Typography
- Spacing
- Shadows
- Border radius
- Z-index layers

Access design tokens through the `_tokens.scss` file.

## 🔄 Dynamic Page Rendering

The application includes a JSON-driven page rendering engine that allows for dynamic page composition:

1. Define page layouts in `/assets/json-pages/`
2. Use the `PageRendererService` to load and render pages
3. Configure components through JSON structures

Example page configuration:
\`\`\`json
{
  "layout": "default",
  "components": [
    {
      "type": "header",
      "props": {
        "title": "Welcome"
      }
    }
  ]
}
\`\`\`

## 🧩 Core Features Implementation

### Standalone Components
All components are configured as standalone, reducing bundle size and improving modularity:

```typescript
@Component({
  standalone: true,
  imports: [CommonModule],
  // ...
})
```

### Zoneless Change Detection
Implemented using `@angular/core/rxjs-interop`:

```typescript
import { effect } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
```

### Angular Signals
State management using Angular's built-in signals:

```typescript
export class MyComponent {
  counter = signal(0);
  doubled = computed(() => this.counter() * 2);
}
```

## 🔒 Security & Best Practices

- Strict TypeScript configuration
- Comprehensive ESLint rules
- Consistent code formatting with Prettier
- Route guards for protected features
- HTTP interceptors for API calls
- Lazy loading for optimal performance

## 📚 Additional Documentation

- [Core Services](docs/CORE_SERVICES.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Page Renderer](docs/PAGE_RENDERER.md)
- [Contributing Guidelines](CONTRIBUTING.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details