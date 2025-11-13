# PNC UI Accelerator - Architecture Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Architecture Diagram](#architecture-diagram)
3. [Core Components](#core-components)
4. [Design Token System](#design-token-system)
5. [JSON Page Renderer](#json-page-renderer)
6. [Layout System](#layout-system)
7. [Code Flow & Data Flow](#code-flow--data-flow)
8. [File Structure & Responsibilities](#file-structure--responsibilities)
9. [Prompt Engineering](#prompt-engineering)
10. [Best Practices](#best-practices)
11. [Challenges & Solutions](#challenges--solutions)
12. [Development Guidelines](#development-guidelines)

## Project Overview

The PNC UI Accelerator is a modern Angular 20 application built with a focus on:
- **Reusable components** for Property & Casualty insurance flows
- **JSON-driven page rendering** for dynamic form generation
- **Design token system** for consistent theming
- **Signal-based state management** with OnPush change detection
- **Responsive layout system** with hamburger and sidebar navigation patterns

### Technology Stack
- **Angular 20** with Standalone Components
- **TypeScript** with strict configuration
- **SCSS** with design token integration
- **Signals** for reactive state management
- **JSON Schema** for page configuration
- **Material Design** components (selective usage)

## Architecture Diagram

```mermaid
graph TB
    %% Top Level Application Structure
    App[App Component] --> Routes[App Routes]
    
    %% Layout System
    Routes --> HamburgerLayout[Hamburger Layout]
    Routes --> SidebarLayout[Sidebar Layout]
    
    %% Core Layout Components
    HamburgerLayout --> Header[Header Component]
    HamburgerLayout --> Footer[Footer Component]
    HamburgerLayout --> StepperNav[Stepper Navigation]
    
    SidebarLayout --> Header
    SidebarLayout --> Footer
    SidebarLayout --> StepperNav
    
    %% Page Rendering System
    HamburgerLayout --> PageRenderer[Page Renderer Component]
    SidebarLayout --> PageRenderer
    
    PageRenderer --> RendererService[Page Renderer Service]
    PageRenderer --> RendererContext[Page Renderer Context]
    PageRenderer --> RendererOutlet[Renderer Outlet]
    
    %% JSON Configuration
    RendererService --> JSONManifest[page-config.json]
    RendererService --> JSONPages[JSON Page Files]
    JSONPages --> MedispaConfig[medispa-customer-info.json]
    JSONPages --> HomeConfig[home.json]
    JSONPages --> OtherConfigs[Other Page Configs]
    
    %% Component Registry
    RendererOutlet --> ComponentRegistry[Component Registry]
    ComponentRegistry --> DynamicComponents[Dynamic Components]
    DynamicComponents --> DynamicButton[Dynamic Button]
    DynamicComponents --> DynamicTextField[Dynamic Text Field]
    DynamicComponents --> DynamicRadio[Dynamic Radio]
    DynamicComponents --> DynamicSelect[Dynamic Select]
    
    %% Common Components
    ComponentRegistry --> CommonComponents[Common Components]
    CommonComponents --> Button[Button Component]
    CommonComponents --> TextField[Text Field Component]
    CommonComponents --> RadioGroup[Radio Group Component]
    CommonComponents --> SelectDropdown[Select Dropdown]
    
    %% Design Token System
    Header --> DesignTokens[Design Tokens]
    Footer --> DesignTokens
    StepperNav --> DesignTokens
    CommonComponents --> DesignTokens
    DynamicComponents --> DesignTokens
    
    DesignTokens --> Colors[_colors.scss]
    DesignTokens --> Typography[_typography.scss]
    DesignTokens --> Spacing[_spacing.scss]
    DesignTokens --> Elevation[_elevation.scss]
    DesignTokens --> Animations[_animations.scss]
    DesignTokens --> MaterialTheme[material-theme.scss]
    
    %% Feature Modules
    Routes --> MedispaFeature[MediSpa Feature]
    Routes --> HomeFeature[Home Feature]
    Routes --> FNOLFeature[FNOL Feature]
    
    MedispaFeature --> MedispaDashboard[MediSpa Dashboard]
    MedispaFeature --> MedispaCustomerInfo[MediSpa Customer Info]
    MedispaFeature --> MedispaQuoteFlow[MediSpa Quote Flow]
    
    %% Data Services
    MedispaFeature --> MedispaDataService[MediSpa Data Service]
    
    classDef layoutComponent fill:#e1f5fe
    classDef coreComponent fill:#f3e5f5
    classDef jsonConfig fill:#fff3e0
    classDef designToken fill:#e8f5e8
    classDef dynamic fill:#fff8e1
    classDef feature fill:#fce4ec
    
    class HamburgerLayout,SidebarLayout,Header,Footer,StepperNav layoutComponent
    class PageRenderer,RendererService,RendererContext,RendererOutlet coreComponent
    class JSONManifest,JSONPages,MedispaConfig,HomeConfig,OtherConfigs jsonConfig
    class DesignTokens,Colors,Typography,Spacing,Elevation,Animations,MaterialTheme designToken
    class ComponentRegistry,DynamicComponents,DynamicButton,DynamicTextField,DynamicRadio,DynamicSelect dynamic
    class MedispaFeature,HomeFeature,FNOLFeature,MedispaDashboard,MedispaCustomerInfo,MedispaQuoteFlow feature
```

## Core Components

### 1. Page Renderer System

#### **Page Renderer Component** (`page-renderer.component.ts`)
```typescript
@Component({
  selector: 'pnc-page-renderer',
  template: `
    <section class="page-renderer">
      <form [formGroup]="context.form">
        <pnc-renderer-outlet [nodes]="nodes()"></pnc-renderer-outlet>
      </form>
    </section>
  `
})
```

**Responsibilities:**
- Loads JSON page configuration by `pageId`
- Creates reactive form context
- Renders page nodes through renderer outlet
- Handles loading states and error handling

**Key Features:**
- Signal-based reactivity
- Automatic form binding
- Error boundary for failed page loads
- Metadata display (title, description)

#### **Page Renderer Service** (`page-renderer.service.ts`)
```typescript
@Injectable({ providedIn: 'root' })
export class PageRendererService {
  loadPageConfig(pageId: string): Observable<PageConfig>
  clearCache(): void
  listPages(): PageManifestEntry[]
}
```

**Responsibilities:**
- Fetches JSON page configurations from assets
- Manages in-memory cache for performance
- Loads and normalizes page manifest
- Provides loading states and error handling

**Data Flow:**
1. Component requests page by ID
2. Service checks cache first
3. If not cached, loads from `/assets/json-pages/`
4. Normalizes configuration with defaults
5. Caches result for future requests

#### **Renderer Outlet** (`renderer-outlet.component.ts`)
```typescript
@Component({
  selector: 'pnc-renderer-outlet',
  template: `
    <ng-container *ngFor="let node of nodes">
      <!-- Dynamic component resolution -->
    </ng-container>
  `
})
```

**Responsibilities:**
- Recursively renders page node tree
- Resolves component types through registry
- Creates dynamic component instances
- Binds form controls and validation

#### **Component Registry** (`component-registry.ts`)
```typescript
export const DEFAULT_COMPONENT_REGISTRY: Record<ComponentKind, Type<unknown>> = {
  heading: DynamicHeadingComponent,
  text: DynamicTextComponent,
  textField: DynamicTextFieldComponent,
  radio: DynamicRadioGroupComponent,
  button: DynamicButtonComponent,
  // ...
};
```

**Responsibilities:**
- Maps JSON component types to Angular components
- Extensible registry for custom components
- Type-safe component resolution
- Dependency injection token for customization

### 2. JSON Page Schema

#### **Page Schema** (`page-schema.ts`)
```typescript
export interface PageConfig {
  readonly id: string;
  readonly layout?: LayoutKind;
  readonly metadata?: PageMetadata;
  readonly nodes: readonly PageNode[];
}

export type PageNode = LayoutNode | ComponentNode;

export interface ComponentNode extends BaseNode {
  readonly type: ComponentKind;
  readonly props?: Record<string, unknown>;
}

export interface LayoutNode extends BaseNode {
  readonly type: LayoutKind;
  readonly children?: readonly PageNode[];
}
```

**Design Principles:**
- **Immutable data structures** for predictable state
- **Compositional architecture** with layout and component nodes
- **Type safety** with strict TypeScript interfaces
- **Extensibility** through base node interface

#### **Example JSON Configuration** (`medispa-customer-info.json`)
```json
{
  "id": "medispa-customer-information",
  "layout": "column",
  "metadata": {
    "title": "MediSpa - Customer Information",
    "description": "Customer information form for MediSpa insurance quote flow"
  },
  "nodes": [
    {
      "type": "section",
      "children": [
        {
          "type": "radio",
          "props": {
            "label": "Type of Insured *",
            "name": "typeOfInsured",
            "options": [
              { "label": "Corporation", "value": "corporation" },
              { "label": "Individual", "value": "individual" }
            ]
          },
          "bindings": [{ "formControl": "typeOfInsured", "defaultValue": "corporation" }],
          "validators": [{ "type": "required", "message": "Type of insured is required" }]
        }
      ]
    }
  ]
}
```

## Design Token System

### **Architecture Overview**
```mermaid
graph TD
    %% Design Token Sources
    Figma[Figma Design System] --> TokensGeneration[Design Tokens Generation]
    DesignSpecs[Design Specifications] --> TokensGeneration
    
    %% Core Token Files
    TokensGeneration --> CoreTokens[Core Design Tokens]
    CoreTokens --> Colors[_colors.scss]
    CoreTokens --> Typography[_typography.scss]
    CoreTokens --> Spacing[_spacing.scss]
    CoreTokens --> Elevation[_elevation.scss]
    CoreTokens --> Animations[_animations.scss]
    
    %% Token Compilation
    Colors --> Index[index.scss]
    Typography --> Index
    Spacing --> Index
    Elevation --> Index
    Animations --> Index
    
    Index --> MaterialTheme[material-theme.scss]
    Index --> TokensTS[tokens.ts]
    
    %% Component Consumption
    MaterialTheme --> AngularMaterial[Angular Material Components]
    Index --> LayoutComponents[Layout Components]
    Index --> CommonComponents[Common Components]
    Index --> DynamicComponents[Dynamic Components]
    Index --> FeatureComponents[Feature Components]
    
    TokensTS --> RuntimeLogic[Runtime Logic]
    RuntimeLogic --> ThemeService[Theme Service]
    RuntimeLogic --> ResponsiveService[Responsive Service]
    
    classDef source fill:#e3f2fd
    classDef token fill:#e8f5e8
    classDef compilation fill:#fff3e0
    classDef consumption fill:#f3e5f5
    
    class Figma,DesignSpecs source
    class CoreTokens,Colors,Typography,Spacing,Elevation,Animations token
    class Index,MaterialTheme,TokensTS compilation
    class AngularMaterial,LayoutComponents,CommonComponents,DynamicComponents,FeatureComponents,RuntimeLogic,ThemeService,ResponsiveService consumption
```

### **Token Structure**

#### **Colors** (`_colors.scss`)
```scss
:root {
  // Primary Brand Colors
  --pnc-color-primary-50: #e0f2fe;
  --pnc-color-primary-100: #bae6fd;
  --pnc-color-primary-500: #0284c7;
  --pnc-color-primary-900: #0a3651;
  
  // Semantic Colors
  --pnc-color-success: #16a34a;
  --pnc-color-warning: #f59e0b;
  --pnc-color-error: #ef4444;
  
  // Surface Colors
  --pnc-color-surface: #ffffff;
  --pnc-color-surface-muted: #f8fafc;
  --pnc-color-surface-elevated: #0f172a;
}
```

#### **Typography** (`_typography.scss`)
```scss
:root {
  // Font Families
  --pnc-font-family-sans: 'Inter', -apple-system, sans-serif;
  --pnc-font-family-mono: 'JetBrains Mono', monospace;
  
  // Font Sizes
  --pnc-typography-xs-size: 0.75rem;
  --pnc-typography-sm-size: 0.875rem;
  --pnc-typography-base-size: 1rem;
  --pnc-typography-lg-size: 1.125rem;
  
  // Font Weights
  --pnc-typography-weight-normal: 400;
  --pnc-typography-weight-medium: 500;
  --pnc-typography-weight-semibold: 600;
}
```

#### **Spacing** (`_spacing.scss`)
```scss
:root {
  // Base Spacing Scale (0.25rem = 4px)
  --pnc-spacing-xs: 0.25rem;   // 4px
  --pnc-spacing-sm: 0.5rem;    // 8px
  --pnc-spacing-md: 0.75rem;   // 12px
  --pnc-spacing-lg: 1rem;      // 16px
  --pnc-spacing-xl: 1.5rem;    // 24px
  --pnc-spacing-2xl: 2rem;     // 32px
  
  // Component-specific spacing
  --pnc-spacing-component-padding: var(--pnc-spacing-md);
  --pnc-spacing-form-gap: var(--pnc-spacing-lg);
}
```

### **Usage Patterns**

#### **SCSS Component Styling**
```scss
@import '../../../design-tokens/index.scss';

.my-component {
  padding: var(--pnc-spacing-lg);
  background-color: var(--pnc-color-surface);
  border-radius: var(--pnc-radius-md);
  color: var(--pnc-color-text);
  
  &__title {
    font-size: var(--pnc-typography-h3-size);
    font-weight: var(--pnc-typography-h3-weight);
    color: var(--pnc-color-primary-600);
  }
}
```

#### **TypeScript Runtime Usage**
```typescript
import { SPACING_TOKENS, COLOR_TOKENS } from '../design-tokens/tokens';

@Component({
  template: `
    <div [style.padding.px]="spacingLg">
      Content with dynamic spacing
    </div>
  `
})
export class MyComponent {
  spacingLg = SPACING_TOKENS.lg;
}
```

## Layout System

### **Component Hierarchy**
```mermaid
graph TD
    %% Layout Components
    LayoutBase[Base Layout Interface] --> HamburgerLayout[Hamburger Layout]
    LayoutBase --> SidebarLayout[Sidebar Layout]
    
    %% Shared Layout Components
    HamburgerLayout --> Header[Header Component]
    HamburgerLayout --> Footer[Footer Component]
    HamburgerLayout --> StepperNav[Stepper Navigation]
    
    SidebarLayout --> Header
    SidebarLayout --> Footer
    SidebarLayout --> StepperNav
    
    %% Header Components
    Header --> UserAvatar[User Avatar]
    Header --> UserMenu[User Menu Dropdown]
    Header --> MenuButton[Hamburger Menu Button]
    Header --> Logo[Brand Logo]
    
    %% Footer Components
    Footer --> FooterSections[Footer Sections]
    FooterSections --> ContactInfo[Contact Information]
    FooterSections --> SupportLinks[Support Links]
    FooterSections --> LegalLinks[Legal Links]
    
    %% Stepper Navigation
    StepperNav --> StepperItem[Stepper Item]
    StepperItem --> StepMarker[Step Marker]
    StepperItem --> StepContent[Step Content]
    StepperItem --> StepConnector[Step Connector]
    
    %% Layout Variants
    HamburgerLayout --> MobileOverlay[Mobile Overlay]
    HamburgerLayout --> SlideOutMenu[Slide-out Menu]
    
    SidebarLayout --> StickyHeader[Sticky Header]
    SidebarLayout --> FixedSidebar[Fixed Sidebar]
    SidebarLayout --> ScrollableContent[Scrollable Content]
    
    classDef layout fill:#e1f5fe
    classDef component fill:#f3e5f5
    classDef feature fill:#e8f5e8
    classDef variant fill:#fff3e0
    
    class LayoutBase,HamburgerLayout,SidebarLayout layout
    class Header,Footer,StepperNav,UserAvatar,UserMenu,MenuButton,Logo,FooterSections,ContactInfo,SupportLinks,LegalLinks,StepperItem,StepMarker,StepContent,StepConnector component
    class StickyHeader,FixedSidebar,ScrollableContent feature
    class MobileOverlay,SlideOutMenu variant
```

### **Responsive Behavior**

#### **Hamburger Layout** (Mobile-First)
```typescript
@Component({
  selector: 'pnc-hamburger-layout',
  template: `
    <!-- Header with hamburger button -->
    <pnc-header [showMenuButton]="true" (menuToggle)="onMenuToggle($event)">
    
    <!-- Mobile overlay -->
    <div class="overlay" *ngIf="menuOpen()" (click)="closeMenu()"></div>
    
    <!-- Slide-out navigation -->
    <nav class="slide-nav" [class.open]="menuOpen()">
      <pnc-stepper-nav [steps]="stepperItems" [vertical]="true">
    </nav>
    
    <!-- Main content -->
    <main class="main-content">
      <ng-content></ng-content>
    </main>
  `
})
```

**Responsive Breakpoints:**
- **Mobile (< 768px)**: Full hamburger menu experience
- **Tablet (768px - 1024px)**: Larger menu, optimized touch targets
- **Desktop (> 1024px)**: Optional persistent sidebar mode

#### **Sidebar Layout** (Desktop-First)
```typescript
@Component({
  selector: 'pnc-sidebar-layout',
  template: `
    <!-- Header without hamburger -->
    <pnc-header [showMenuButton]="false">
    
    <!-- Container with sidebar and content -->
    <div class="layout-container">
      <!-- Fixed sidebar -->
      <aside class="sidebar">
        <pnc-stepper-nav [steps]="stepperItems" [showDescriptions]="true">
      </aside>
      
      <!-- Main content area -->
      <main class="main-content">
        <ng-content></ng-content>
      </main>
    </div>
  `
})
```

**Responsive Behavior:**
- **Desktop (> 1024px)**: Full sidebar with descriptions
- **Tablet (768px - 1024px)**: Narrower sidebar, compact descriptions
- **Mobile (< 768px)**: Converts to hamburger layout automatically

## Code Flow & Data Flow

### **Application Initialization Flow**
```mermaid
sequenceDiagram
    participant App as App Component
    participant Router as Angular Router
    participant Layout as Layout Component
    participant PageRenderer as Page Renderer
    participant RendererService as Renderer Service
    participant HTTP as HTTP Client
    participant JSON as JSON Assets
    
    App->>Router: Navigate to /medispa/customer-information
    Router->>Layout: Load MediSpa Component
    Layout->>PageRenderer: Initialize with pageId
    PageRenderer->>RendererService: loadPageConfig('medispa-customer-information')
    RendererService->>HTTP: GET /assets/json-pages/page-config.json
    HTTP->>JSON: Fetch manifest
    JSON-->>HTTP: Return manifest
    HTTP-->>RendererService: Manifest data
    RendererService->>HTTP: GET /assets/json-pages/medispa-customer-info.json
    HTTP->>JSON: Fetch page config
    JSON-->>HTTP: Return page config
    HTTP-->>RendererService: Page configuration
    RendererService-->>PageRenderer: Normalized PageConfig
    PageRenderer->>PageRenderer: Build reactive form
    PageRenderer->>Layout: Render page nodes
    Layout-->>App: Fully rendered page
```

### **Form Interaction Flow**
```mermaid
sequenceDiagram
    participant User as User
    participant Component as Form Component
    participant FormControl as Reactive Form
    participant Validation as Validators
    participant State as Component State
    participant Navigation as Router
    
    User->>Component: Input change (e.g., radio selection)
    Component->>FormControl: Update form value
    FormControl->>Validation: Validate input
    Validation-->>FormControl: Validation result
    FormControl->>State: Update component state
    State->>Component: Trigger change detection
    Component->>Component: Update UI (errors, dependencies)
    
    User->>Component: Click "Next" button
    Component->>FormControl: Validate all fields
    FormControl->>Validation: Run all validators
    Validation-->>FormControl: Validation results
    
    alt Form Valid
        Component->>Navigation: Navigate to next step
        Navigation->>Component: Route change
    else Form Invalid
        Component->>Component: Display errors
        Component->>User: Focus first error field
    end
```

### **Design Token Resolution Flow**
```mermaid
sequenceDiagram
    participant Build as Build Process
    participant SCSS as SCSS Compiler
    participant Tokens as Design Tokens
    participant CSS as Compiled CSS
    participant Component as Component
    participant Browser as Browser
    
    Build->>SCSS: Compile component styles
    SCSS->>Tokens: Import design tokens
    Tokens-->>SCSS: CSS custom properties
    SCSS->>CSS: Generate compiled CSS
    CSS->>Component: Apply styles
    Component->>Browser: Render component
    Browser->>Browser: Resolve CSS custom properties
    Browser-->>Component: Styled component
```

## File Structure & Responsibilities

### **Project Structure**
```
src/
├── app/
│   ├── app.component.ts              # Root application component
│   ├── app.config.ts                 # Application configuration
│   ├── app.routes.ts                 # Route configuration
│   └── features/                     # Feature modules
│       ├── medispa/                  # MediSpa insurance feature
│       │   ├── medispa-dashboard.component.ts
│       │   ├── medispa-customer-information.component.ts
│       │   ├── medispa-quote-flow.component.ts
│       │   └── medispa-data.service.ts
│       ├── home/
│       │   └── home.component.ts
│       └── fnol/
│           └── fnol.component.ts
├── assets/
│   └── json-pages/                   # JSON page configurations
│       ├── page-config.json          # Page manifest
│       ├── medispa-customer-info.json
│       ├── home.json
│       └── fnol.json
├── common/
│   └── components/                   # Reusable components
│       ├── layout/                   # Layout components
│       │   ├── header.component.ts
│       │   ├── footer.component.ts
│       │   ├── stepper-nav.component.ts
│       │   ├── hamburger-layout.component.ts
│       │   └── sidebar-layout.component.ts
│       ├── button/
│       ├── text-field/
│       ├── radio-group/
│       └── select-dropdown/
├── design-tokens/                    # Design system tokens
│   ├── _colors.scss
│   ├── _typography.scss
│   ├── _spacing.scss
│   ├── _elevation.scss
│   ├── _animations.scss
│   ├── index.scss
│   ├── material-theme.scss
│   └── tokens.ts
└── renderer/                         # JSON page rendering system
    ├── page-renderer.component.ts
    ├── page-renderer.service.ts
    ├── page-renderer-context.service.ts
    ├── renderer-outlet.component.ts
    ├── page-schema.ts
    ├── component-registry.ts
    └── components/                   # Dynamic renderer components
        ├── dynamic-button.component.ts
        ├── dynamic-text-field.component.ts
        ├── dynamic-radio-group.component.ts
        └── dynamic-select.component.ts
```

### **File Responsibilities Matrix**

| Component | Responsibility | Dependencies | Consumers |
|-----------|---------------|--------------|-----------|
| **App Component** | Application root, global providers | Angular core | Browser |
| **App Routes** | Route configuration, lazy loading | Feature components | Router |
| **Layout Components** | Page structure, navigation, responsive behavior | Common components, design tokens | Feature pages |
| **Page Renderer** | JSON-to-component transformation | Renderer service, component registry | Layout components |
| **Renderer Service** | JSON loading, caching, normalization | HTTP client, page schema | Page renderer |
| **Component Registry** | Component type mapping | Dynamic components | Renderer outlet |
| **Design Tokens** | Centralized styling constants | None | All styled components |
| **Common Components** | Reusable UI primitives | Design tokens | Feature components, dynamic components |
| **Dynamic Components** | Renderer-specific component wrappers | Common components | Component registry |
| **Feature Components** | Business logic, page-specific behavior | Layout components, data services | App routes |

### **Key File Details**

#### **`page-renderer.service.ts`**
```typescript
@Injectable({ providedIn: 'root' })
export class PageRendererService {
  // In-memory cache for performance
  private readonly cache = signal<PageCacheEntry[]>([]);
  
  // Manifest loading with fallback
  loadPageConfig(pageId: string): Observable<PageConfig> {
    // 1. Check cache first
    // 2. Load manifest if needed
    // 3. Resolve page file path
    // 4. Fetch and normalize configuration
    // 5. Cache result
    // 6. Return normalized config
  }
}
```

**Key Responsibilities:**
- Performance optimization through caching
- Error handling for missing configurations
- Configuration normalization and validation
- Manifest management for page discovery

#### **`component-registry.ts`**
```typescript
export const DEFAULT_COMPONENT_REGISTRY: Record<ComponentKind, Type<unknown>> = {
  // Layout primitives
  heading: DynamicHeadingComponent,
  text: DynamicTextComponent,
  link: DynamicLinkComponent,
  
  // Form controls
  textField: DynamicTextFieldComponent,
  textArea: DynamicTextAreaComponent,
  radio: DynamicRadioGroupComponent,
  dropdown: DynamicSelectComponent,
  button: DynamicButtonComponent,
  
  // Advanced components
  date: DynamicDateFieldComponent,
  multiSelect: DynamicSelectComponent,
  checkbox: DynamicCheckboxComponent,
};
```

**Extension Pattern:**
```typescript
// Custom registry for specific features
export const MEDISPA_COMPONENT_REGISTRY = {
  ...DEFAULT_COMPONENT_REGISTRY,
  insuranceCalculator: InsuranceCalculatorComponent,
  riskAssessment: RiskAssessmentComponent,
};

// Provide custom registry
providers: [
  {
    provide: PNC_COMPONENT_REGISTRY,
    useValue: MEDISPA_COMPONENT_REGISTRY
  }
]
```

#### **`medispa-customer-info.json`**
```json
{
  "id": "medispa-customer-information",
  "layout": "column",
  "metadata": {
    "title": "MediSpa - Customer Information",
    "description": "Customer information form for MediSpa insurance quote flow",
    "version": "1.0.0"
  },
  "nodes": [
    {
      "type": "section",
      "props": { "className": "form-section" },
      "children": [
        {
          "type": "radio",
          "props": {
            "label": "Type of Insured *",
            "name": "typeOfInsured",
            "options": [
              { "label": "Corporation", "value": "corporation" },
              { "label": "Individual", "value": "individual" }
            ]
          },
          "bindings": [
            {
              "formControl": "typeOfInsured",
              "defaultValue": "corporation"
            }
          ],
          "validators": [
            {
              "type": "required",
              "message": "Type of insured is required"
            }
          ]
        }
      ]
    }
  ]
}
```

**Configuration Features:**
- **Hierarchical structure** with layout and component nodes
- **Form binding** with reactive form integration
- **Validation rules** with custom error messages
- **Conditional rendering** with visibility expressions
- **Accessibility** attributes and ARIA support

## Prompt Engineering

### **Prompt Library Structure**

The project includes a comprehensive prompt library for AI-assisted development:

#### **`prompt-common-components-library.md`**
```markdown
## Prompt: Common Components Library (Angular 20, Signals)

**Goal**
Create or enhance a reusable common components library under src/common/components for the pnc-ui-accelerator Angular 20 project.

**Requirements**
- Standalone components only; changeDetection: ChangeDetectionStrategy.OnPush
- Zoneless setup (provideZoneChangeDetection) respected; avoid direct Zone.js usage
- Manage internal state with Angular Signals (signal, computed, effect)
- SCSS styles consume design tokens from src/design-tokens
- Accessibility: ARIA roles, keyboard navigation, focus management, i18n-ready text

**Deliverables**
- Directory scaffolding commands
- Implementation snippets: TypeScript, template, SCSS with tokens, signal-based state
- Testing patterns: TestBed with zoneless providers, a11y verifications
```

#### **`prompt-design-tokens.md`**
```markdown
# Design Tokens Prompt

1. Centralize all brand colors, typography, spacing, and elevation values in `src/design-tokens`
2. Expose tokens as CSS variables and TypeScript maps so both stylesheets and runtime logic share the same source of truth
3. When adding a new token file, document the token namespace, expected usage, and any fallback values
4. Update consuming components to reference tokens via `var(--token-name)` (SCSS) or the exported constants (TypeScript)
```

#### **`prompt-json-page-renderer.md`**
```markdown
# JSON Page Renderer Prompt

1. Declare page entries in `src/assets/json-pages/page-config.json` (id, display name, model file)
2. Author each page model in its own JSON file (`nodes` array) using layout primitives
3. Keep component bindings explicit: use `bindings.formControl` for form fields
4. The `PageRendererService` caches the manifest and page configs
5. Layout `span` metadata (1-12) controls responsive widths
```

#### **`prompt-image-to-code.md`**
```markdown
# Image-to-Code Prompt

1. Gather design inputs upfront: export the source image plus key design tokens
2. Break the layout into logical sections (header, hero, cards, forms)
3. Reuse existing components/design tokens where possible
4. Map visual styles to CSS/SCSS variables first
5. Scaffold HTML/Angular structure with semantic elements
6. Document assumptions (missing assets, ambiguous interactions)
```

### **Prompt Engineering Best Practices**

#### **1. Context-Aware Prompts**
- **Project-specific**: Reference existing architecture and patterns
- **Technology-focused**: Specify Angular 20, Signals, TypeScript
- **Constraint-driven**: Define limitations and requirements upfront

#### **2. Incremental Complexity**
```markdown
// Start simple
"Create a basic button component with design tokens"

// Add complexity
"Enhance the button with loading states, icons, and accessibility"

// Integrate with system
"Update the button to work with the JSON page renderer"
```

#### **3. Validation Patterns**
```markdown
**Validation Steps**
1. Run `npm run lint` for code quality
2. Run `npm run test` for unit tests
3. Run `npm run build` for compilation checks
4. Test accessibility with screen reader
5. Verify responsive design on mobile/desktop
```

### **AI-Assisted Development Workflow**

#### **Step 1: Architecture Planning**
```markdown
Prompt: "Design the architecture for a [feature] that integrates with our JSON page renderer system. Consider:
- Component hierarchy and data flow
- Integration with design tokens
- Form handling and validation
- Accessibility requirements
- Mobile responsiveness"
```

#### **Step 2: Implementation**
```markdown
Prompt: "Implement [component] following our established patterns:
- Use Angular 20 standalone components
- Implement OnPush change detection
- Use signals for state management
- Apply design tokens for styling
- Include accessibility attributes"
```

#### **Step 3: Integration**
```markdown
Prompt: "Integrate [component] with our existing systems:
- Add to component registry
- Create JSON schema for page renderer
- Update layout components if needed
- Add to design system documentation"
```

#### **Step 4: Testing & Refinement**
```markdown
Prompt: "Review and improve [implementation]:
- Check for best practices violations
- Optimize performance
- Enhance accessibility
- Add error handling
- Update documentation"
```

## Best Practices

### **1. Component Architecture**

#### **Standalone Components**
```typescript
@Component({
  selector: 'pnc-my-component',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyComponent {
  // Signal-based state
  private readonly state = signal<ComponentState>({ ... });
  readonly loading = computed(() => this.state().loading);
  
  // Reactive effects
  constructor() {
    effect(() => {
      // Side effects based on state changes
    });
  }
}
```

#### **Composition Over Inheritance**
```typescript
// Good: Composition
@Component({
  template: `
    <pnc-form-field>
      <pnc-text-input [model]="value" (modelChange)="onValueChange($event)">
      <pnc-validation-message [errors]="errors()">
    </pnc-form-field>
  `
})

// Avoid: Deep inheritance hierarchies
class BaseFormComponent extends BaseComponent extends BaseValidationComponent { }
```

### **2. State Management**

#### **Signal-Based Reactive State**
```typescript
export class FormComponent {
  // Primitive signals for direct state
  private readonly formData = signal<FormData>({});
  private readonly errors = signal<ValidationErrors>({});
  
  // Computed signals for derived state
  readonly isValid = computed(() => Object.keys(this.errors()).length === 0);
  readonly canSubmit = computed(() => this.isValid() && !this.loading());
  
  // Effects for side effects
  constructor() {
    effect(() => {
      const data = this.formData();
      this.validateForm(data);
    });
  }
}
```

#### **Form State Pattern**
```typescript
// Centralized form state management
export class FormStateService {
  private readonly state = signal<FormState>({ ... });
  
  readonly formData = computed(() => this.state().data);
  readonly errors = computed(() => this.state().errors);
  readonly touched = computed(() => this.state().touched);
  
  updateField(name: string, value: unknown): void {
    this.state.update(state => ({
      ...state,
      data: { ...state.data, [name]: value },
      touched: { ...state.touched, [name]: true }
    }));
  }
}
```

### **3. Design Token Usage**

#### **Consistent Token Application**
```scss
// Component styles using tokens
.form-field {
  // Use semantic tokens
  padding: var(--pnc-spacing-form-padding);
  margin-bottom: var(--pnc-spacing-form-gap);
  
  // Use component-specific tokens when needed
  border-radius: var(--pnc-radius-form-field);
  border: 1px solid var(--pnc-color-form-border);
  
  &:focus-within {
    border-color: var(--pnc-color-form-focus);
    box-shadow: var(--pnc-elevation-form-focus);
  }
  
  &[data-error="true"] {
    border-color: var(--pnc-color-error);
  }
}
```

#### **Runtime Token Access**
```typescript
import { DESIGN_TOKENS } from '../design-tokens/tokens';

@Component({
  template: `
    <div [style.padding.px]="spacing.lg">
      Dynamic content
    </div>
  `
})
export class DynamicComponent {
  readonly spacing = DESIGN_TOKENS.spacing;
  readonly colors = DESIGN_TOKENS.colors;
}
```

### **4. JSON Configuration Best Practices**

#### **Schema Validation**
```typescript
// JSON schema for configuration validation
export const PAGE_CONFIG_SCHEMA = {
  type: 'object',
  required: ['id', 'nodes'],
  properties: {
    id: { type: 'string', pattern: '^[a-z][a-z0-9-]*$' },
    layout: { enum: ['row', 'column', 'section', 'card'] },
    nodes: {
      type: 'array',
      items: { $ref: '#/definitions/PageNode' }
    }
  }
};
```

#### **Configuration Conventions**
```json
{
  "id": "kebab-case-page-id",
  "layout": "column",
  "metadata": {
    "title": "Human Readable Title",
    "description": "Clear description for accessibility"
  },
  "nodes": [
    {
      "type": "section",
      "props": {
        "className": "semantic-class-name",
        "ariaLabel": "Accessible section label"
      },
      "children": []
    }
  ]
}
```

### **5. Accessibility Guidelines**

#### **ARIA Implementation**
```typescript
@Component({
  template: `
    <fieldset class="form-section" [attr.aria-labelledby]="sectionId">
      <legend [id]="sectionId">{{ sectionTitle }}</legend>
      
      <div class="form-field" [attr.aria-describedby]="helpId">
        <label [for]="fieldId">{{ label }}</label>
        <input 
          [id]="fieldId" 
          [attr.aria-invalid]="hasError()"
          [attr.aria-describedby]="hasError() ? errorId : helpId">
        <div [id]="helpId" class="help-text">{{ helpText }}</div>
        <div [id]="errorId" class="error-text" *ngIf="hasError()">
          {{ errorMessage }}
        </div>
      </div>
    </fieldset>
  `
})
```

#### **Keyboard Navigation**
```typescript
@Component({
  host: {
    '(keydown)': 'onKeyDown($event)',
    '[attr.tabindex]': 'tabindex',
    'role': 'button'
  }
})
export class InteractiveComponent {
  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.activate();
    }
  }
}
```

### **6. Performance Optimization**

#### **OnPush Change Detection**
```typescript
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OptimizedComponent {
  // Use signals for automatic change detection optimization
  readonly data = signal<Data>(initialData);
  
  // Mark for check only when necessary
  constructor(private cdr: ChangeDetectorRef) {}
  
  onExternalEvent(): void {
    // Manual change detection trigger if needed
    this.cdr.markForCheck();
  }
}
```

#### **Lazy Loading Patterns**
```typescript
// Route-level lazy loading
const routes: Routes = [
  {
    path: 'medispa',
    loadComponent: () => import('./medispa/medispa.component').then(m => m.MedispaComponent)
  }
];

// Component-level lazy loading
@Component({
  template: `
    <ng-container *ngIf="showAdvanced()">
      <ng-container *ngComponentOutlet="advancedComponent() | async">
    </ng-container>
  `
})
export class LazyComponent {
  readonly advancedComponent = signal<Promise<Type<unknown>> | null>(null);
  
  loadAdvanced(): void {
    this.advancedComponent.set(
      import('./advanced.component').then(m => m.AdvancedComponent)
    );
  }
}
```

## Challenges & Solutions

### **1. Challenge: Complex Form State Management**

#### **Problem**
- Multiple interdependent form fields
- Conditional validation rules
- Dynamic field visibility
- Cross-field validation

#### **Solution: Reactive Form Architecture**
```typescript
export class FormManagerService {
  private readonly formBuilder = inject(FormBuilder);
  
  createDynamicForm(config: FormConfig): FormGroup {
    const controls: Record<string, FormControl> = {};
    
    config.fields.forEach(field => {
      const validators = this.buildValidators(field.validators);
      controls[field.name] = new FormControl(field.defaultValue, validators);
    });
    
    const form = this.formBuilder.group(controls);
    
    // Add cross-field validators
    config.crossFieldValidators?.forEach(validator => {
      form.addValidators(this.buildCrossFieldValidator(validator));
    });
    
    return form;
  }
  
  private buildValidators(validatorConfigs: ValidatorConfig[]): ValidatorFn[] {
    return validatorConfigs.map(config => {
      switch (config.type) {
        case 'required': return Validators.required;
        case 'email': return Validators.email;
        case 'custom': return this.buildCustomValidator(config);
        default: throw new Error(`Unknown validator: ${config.type}`);
      }
    });
  }
}
```

### **2. Challenge: Design Token Consistency**

#### **Problem**
- Manual token application prone to errors
- Inconsistent spacing and colors
- Difficult to maintain design system updates

#### **Solution: Automated Token Tooling**
```typescript
// Build-time token validation
export function validateDesignTokenUsage(scss: string): ValidationResult {
  const hardcodedValues = /(?:margin|padding|color|font-size):\s*(?:\d+px|#[0-9a-f]{6})/gi;
  const matches = scss.match(hardcodedValues);
  
  if (matches) {
    return {
      valid: false,
      errors: matches.map(match => `Hardcoded value detected: ${match}. Use design token instead.`)
    };
  }
  
  return { valid: true, errors: [] };
}

// ESLint rule for TypeScript
export const noHardcodedTokensRule = {
  create(context: any) {
    return {
      Literal(node: any) {
        if (typeof node.value === 'string' && /^#[0-9a-f]{6}$/i.test(node.value)) {
          context.report({
            node,
            message: 'Use design tokens instead of hardcoded color values'
          });
        }
      }
    };
  }
};
```

### **3. Challenge: JSON Configuration Complexity**

#### **Problem**
- Large JSON files difficult to maintain
- No compile-time validation
- Complex conditional logic

#### **Solution: Schema-Driven Development**
```typescript
// JSON Schema definitions
export const PAGE_NODE_SCHEMA = {
  oneOf: [
    { $ref: '#/definitions/LayoutNode' },
    { $ref: '#/definitions/ComponentNode' }
  ],
  definitions: {
    LayoutNode: {
      type: 'object',
      required: ['type', 'children'],
      properties: {
        type: { enum: ['row', 'column', 'section', 'card'] },
        children: {
          type: 'array',
          items: { $ref: '#/definitions/PageNode' }
        }
      }
    },
    ComponentNode: {
      type: 'object',
      required: ['type'],
      properties: {
        type: { enum: ['textField', 'button', 'radio'] },
        props: { type: 'object' }
      }
    }
  }
};

// Build-time validation
import Ajv from 'ajv';

export function validatePageConfig(config: unknown): boolean {
  const ajv = new Ajv();
  const validate = ajv.compile(PAGE_NODE_SCHEMA);
  return validate(config);
}
```

### **4. Challenge: Component Library Scalability**

#### **Problem**
- Growing number of similar components
- Inconsistent API patterns
- Difficult component discovery

#### **Solution: Component Generator & Standards**
```typescript
// Component generator CLI
export async function generateComponent(options: ComponentOptions): Promise<void> {
  const template = await loadTemplate(options.type);
  const componentCode = await renderTemplate(template, options);
  
  // Create component files
  await writeFile(`${options.path}/${options.name}.component.ts`, componentCode.typescript);
  await writeFile(`${options.path}/${options.name}.component.scss`, componentCode.styles);
  await writeFile(`${options.path}/${options.name}.component.spec.ts`, componentCode.tests);
  
  // Update component registry
  await updateComponentRegistry(options.name, options.type);
  
  // Generate documentation
  await generateComponentDocs(options);
}

// Standard component interface
export interface StandardComponent<T = any> {
  readonly model: WritableSignal<T>;
  readonly error: Signal<string | null>;
  readonly disabled: InputSignal<boolean>;
  readonly required: InputSignal<boolean>;
  
  readonly modelChange: OutputEmitterRef<T>;
  readonly blur: OutputEmitterRef<void>;
  readonly focus: OutputEmitterRef<void>;
}
```

### **5. Challenge: Performance at Scale**

#### **Problem**
- Large forms with many fields
- Complex conditional rendering
- Memory usage with cached data

#### **Solution: Performance Optimization Strategy**
```typescript
// Virtual scrolling for large forms
@Component({
  template: `
    <cdk-virtual-scroll-viewport itemSize="120" class="form-viewport">
      <div *cdkVirtualFor="let field of fields(); trackBy: trackByField" class="form-field">
        <ng-container [ngComponentOutlet]="getComponent(field.type)" 
                      [ngComponentOutletInputs]="getInputs(field)">
        </ng-container>
      </div>
    </cdk-virtual-scroll-viewport>
  `
})
export class LargeFormComponent {
  readonly fields = computed(() => this.config().fields);
  
  trackByField(_: number, field: FormField): string {
    return field.id;
  }
}

// Memory management for cache
export class CacheManager {
  private readonly cache = new Map<string, CacheEntry>();
  private readonly maxSize = 100;
  private readonly ttl = 5 * 60 * 1000; // 5 minutes
  
  set(key: string, value: any): void {
    if (this.cache.size >= this.maxSize) {
      this.evictOldest();
    }
    
    this.cache.set(key, {
      value,
      timestamp: Date.now(),
      accessCount: 0
    });
  }
  
  private evictOldest(): void {
    const now = Date.now();
    let oldestKey: string | null = null;
    let oldestTime = now;
    
    for (const [key, entry] of this.cache.entries()) {
      if (now - entry.timestamp > this.ttl) {
        this.cache.delete(key);
      } else if (entry.timestamp < oldestTime) {
        oldestTime = entry.timestamp;
        oldestKey = key;
      }
    }
    
    if (oldestKey) {
      this.cache.delete(oldestKey);
    }
  }
}
```

## Development Guidelines

### **1. Code Organization**

#### **Feature Module Structure**
```
feature/
├── components/           # Feature-specific components
│   ├── feature-page.component.ts
│   ├── feature-form.component.ts
│   └── feature-summary.component.ts
├── services/            # Feature data services
│   ├── feature-data.service.ts
│   └── feature-validation.service.ts
├── models/              # TypeScript interfaces
│   ├── feature.interface.ts
│   └── feature-config.interface.ts
├── utils/               # Feature utilities
│   └── feature.utils.ts
└── index.ts            # Public API exports
```

#### **Component Structure Standards**
```typescript
@Component({
  selector: 'pnc-component-name',
  standalone: true,
  imports: [/* organized alphabetically */],
  template: `/* inline for small templates */`,
  templateUrl: './component.component.html', // for larger templates
  styleUrls: ['./component.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    // Host bindings for accessibility and styling
  }
})
export class ComponentNameComponent implements OnInit, OnDestroy {
  // 1. Injected dependencies
  private readonly service = inject(ServiceName);
  
  // 2. Input properties
  @Input() required: boolean = false;
  
  // 3. Output properties
  @Output() valueChange = new EventEmitter<string>();
  
  // 4. Public signals and computed values
  readonly value = signal<string>('');
  readonly isValid = computed(() => /* validation logic */);
  
  // 5. Private state
  private readonly internalState = signal<InternalState>({ /* ... */ });
  
  // 6. Constructor with effects
  constructor() {
    effect(() => {
      // Reactive effects
    });
  }
  
  // 7. Lifecycle methods
  ngOnInit(): void { /* ... */ }
  ngOnDestroy(): void { /* ... */ }
  
  // 8. Public methods
  public focus(): void { /* ... */ }
  
  // 9. Event handlers
  onInputChange(value: string): void { /* ... */ }
  
  // 10. Private methods
  private validateInput(value: string): boolean { /* ... */ }
}
```

### **2. Testing Strategy**

#### **Unit Testing Patterns**
```typescript
describe('ComponentName', () => {
  let component: ComponentNameComponent;
  let fixture: ComponentFixture<ComponentNameComponent>;
  
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentNameComponent],
      providers: [
        // Mock services
        { provide: ServiceName, useValue: mockService }
      ]
    }).compileComponents();
    
    fixture = TestBed.createComponent(ComponentNameComponent);
    component = fixture.componentInstance;
  });
  
  describe('Initialization', () => {
    it('should create component', () => {
      expect(component).toBeTruthy();
    });
    
    it('should initialize with default values', () => {
      expect(component.value()).toBe('');
      expect(component.isValid()).toBe(false);
    });
  });
  
  describe('Input Changes', () => {
    it('should react to value changes', fakeAsync(() => {
      // Test signal reactivity
      component.value.set('test value');
      tick();
      fixture.detectChanges();
      
      expect(component.isValid()).toBe(true);
    }));
  });
  
  describe('Accessibility', () => {
    it('should have proper ARIA attributes', () => {
      fixture.detectChanges();
      const input = fixture.debugElement.query(By.css('input'));
      
      expect(input.nativeElement.getAttribute('aria-required')).toBe('false');
      expect(input.nativeElement.getAttribute('aria-invalid')).toBe('false');
    });
  });
});
```

#### **Integration Testing**
```typescript
describe('PageRenderer Integration', () => {
  let pageRenderer: PageRendererService;
  let httpMock: HttpTestingController;
  
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PageRendererService]
    });
    
    pageRenderer = TestBed.inject(PageRendererService);
    httpMock = TestBed.inject(HttpTestingController);
  });
  
  it('should load and cache page configuration', fakeAsync(() => {
    const mockConfig: PageConfig = {
      id: 'test-page',
      nodes: []
    };
    
    // First request
    pageRenderer.loadPageConfig('test-page').subscribe();
    tick();
    
    const req1 = httpMock.expectOne('/assets/json-pages/test-page.json');
    req1.flush(mockConfig);
    
    // Second request should use cache
    pageRenderer.loadPageConfig('test-page').subscribe();
    tick();
    
    httpMock.expectNone('/assets/json-pages/test-page.json');
  }));
});
```

### **3. Documentation Standards**

#### **Component Documentation**
```typescript
/**
 * A reusable text input component with validation and accessibility features.
 * 
 * @example
 * ```html
 * <pnc-text-field
 *   label="Email Address"
 *   [model]="email"
 *   (modelChange)="onEmailChange($event)"
 *   [required]="true"
 *   type="email">
 * </pnc-text-field>
 * ```
 * 
 * @accessibility
 * - Supports screen readers with proper ARIA labels
 * - Keyboard navigation with Tab and Enter
 * - Error announcements for validation failures
 * 
 * @design-tokens
 * - Uses `--pnc-color-form-border` for border styling
 * - Uses `--pnc-spacing-form-padding` for internal spacing
 */
@Component({
  selector: 'pnc-text-field',
  // ...
})
export class TextFieldComponent {
  /**
   * The current value of the input field.
   * @example "user@example.com"
   */
  @Input() model: string = '';
  
  /**
   * Whether the field is required for form submission.
   * @default false
   */
  @Input() required: boolean = false;
  
  /**
   * Emitted when the input value changes.
   * @param value The new input value
   */
  @Output() modelChange = new EventEmitter<string>();
}
```

#### **Service Documentation**
```typescript
/**
 * Manages loading and caching of JSON page configurations.
 * 
 * The service handles:
 * - Loading page manifests from `/assets/json-pages/page-config.json`
 * - Fetching individual page configurations
 * - In-memory caching for performance
 * - Error handling and fallback behavior
 * 
 * @example
 * ```typescript
 * constructor(private pageRenderer: PageRendererService) {}
 * 
 * loadPage(id: string): void {
 *   this.pageRenderer.loadPageConfig(id).subscribe(config => {
 *     this.renderPage(config);
 *   });
 * }
 * ```
 */
@Injectable({ providedIn: 'root' })
export class PageRendererService {
  /**
   * Loads a page configuration by ID.
   * 
   * @param pageId - The unique identifier for the page
   * @returns Observable of the normalized page configuration
   * @throws PageNotFoundError when the page doesn't exist
   */
  loadPageConfig(pageId: string): Observable<PageConfig> {
    // Implementation...
  }
}
```

### **4. Version Control & Deployment**

#### **Git Workflow**
```bash
# Feature development
git checkout -b feature/component-name
# Make changes...
git commit -m "feat(components): add new text field component

- Implements signal-based state management
- Includes accessibility attributes
- Uses design tokens for styling
- Adds comprehensive unit tests

Closes #123"

# Pull request process
git push origin feature/component-name
# Create PR with template
```

#### **Commit Message Standards**
```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`
Scopes: `components`, `renderer`, `tokens`, `layout`, `services`, `tests`

#### **CI/CD Pipeline**
```yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - run: npm ci
      - run: npm run lint
      - run: npm run test -- --watch=false --browsers=ChromeHeadless
      - run: npm run build
      - run: npm run test:e2e
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3
```

This comprehensive documentation provides a complete overview of the PNC UI Accelerator architecture, implementation patterns, and development guidelines. It serves as both a reference for current development and a guide for future enhancements and team onboarding.
