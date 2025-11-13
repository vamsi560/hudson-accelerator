# PNC UI Accelerator - Technical Specifications

## Table of Contents
1. [Technology Stack](#technology-stack)
2. [Project Configuration](#project-configuration)
3. [Component Specifications](#component-specifications)
4. [JSON Schema Specifications](#json-schema-specifications)
5. [Design Token Implementation](#design-token-implementation)
6. [Performance Requirements](#performance-requirements)
7. [Accessibility Standards](#accessibility-standards)
8. [Testing Strategy](#testing-strategy)
9. [Build & Deployment](#build--deployment)
10. [Development Workflow](#development-workflow)

## Technology Stack

### Core Technologies
- **Angular**: 20.x (Latest with Zoneless)
- **TypeScript**: 5.7+
- **Node.js**: 18.x LTS
- **npm**: 9.x

### Development Dependencies
```json
{
  "dependencies": {
    "@angular/core": "^20.0.0",
    "@angular/common": "^20.0.0",
    "@angular/router": "^20.0.0",
    "@angular/forms": "^20.0.0",
    "@angular/cdk": "^20.0.0",
    "rxjs": "^7.8.0"
  },
  "devDependencies": {
    "@angular/cli": "^20.0.0",
    "@angular/build": "^20.0.0",
    "typescript": "~5.7.0",
    "sass": "^1.77.0",
    "eslint": "^8.57.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "prettier": "^3.0.0",
    "jest": "^29.0.0",
    "cypress": "^13.0.0"
  }
}
```

### Browser Support Matrix
| Browser | Version | Support Level |
|---------|---------|---------------|
| Chrome | 90+ | Full Support |
| Firefox | 88+ | Full Support |
| Safari | 14+ | Full Support |
| Edge | 90+ | Full Support |
| IE | None | Not Supported |

## Project Configuration

### TypeScript Configuration (`tsconfig.json`)
```json
{
  "compileOnSave": false,
  "compilerOptions": {
    "baseUrl": "./",
    "outDir": "./dist/out-tsc",
    "forceConsistentCasingInFileNames": true,
    "strict": true,
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "sourceMap": true,
    "declaration": false,
    "downlevelIteration": true,
    "experimentalDecorators": true,
    "moduleResolution": "bundler",
    "importHelpers": true,
    "target": "ES2022",
    "module": "ES2022",
    "lib": ["ES2022", "dom"],
    "paths": {
      "@common/*": ["src/common/*"],
      "@renderer/*": ["src/renderer/*"],
      "@design-tokens/*": ["src/design-tokens/*"],
      "@assets/*": ["src/assets/*"]
    }
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false,
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true,
    "strictTemplates": true
  }
}
```

### ESLint Configuration (`.eslintrc.json`)
```json
{
  "root": true,
  "ignorePatterns": ["projects/**/*"],
  "overrides": [
    {
      "files": ["*.ts"],
      "extends": [
        "eslint:recommended",
        "@typescript-eslint/recommended",
        "@angular-eslint/recommended",
        "@angular-eslint/template/process-inline-templates"
      ],
      "rules": {
        "@angular-eslint/directive-selector": [
          "error",
          {
            "type": "attribute",
            "prefix": "pnc",
            "style": "camelCase"
          }
        ],
        "@angular-eslint/component-selector": [
          "error",
          {
            "type": "element",
            "prefix": "pnc",
            "style": "kebab-case"
          }
        ],
        "@typescript-eslint/no-explicit-any": "warn",
        "@typescript-eslint/no-unused-vars": "error",
        "prefer-const": "error",
        "no-var": "error"
      }
    },
    {
      "files": ["*.html"],
      "extends": ["@angular-eslint/template/recommended"],
      "rules": {}
    }
  ]
}
```

### Angular Configuration (`angular.json`)
```json
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1,
  "newProjectRoot": "projects",
  "projects": {
    "pnc-ui-accelerator": {
      "projectType": "application",
      "root": "",
      "sourceRoot": "src",
      "prefix": "pnc",
      "architect": {
        "build": {
          "builder": "@angular/build:application",
          "options": {
            "outputPath": "dist/pnc-ui-accelerator",
            "index": "src/index.html",
            "browser": "src/main.ts",
            "polyfills": ["zone.js"],
            "tsConfig": "tsconfig.app.json",
            "inlineStyleLanguage": "scss",
            "assets": ["src/favicon.ico", "src/assets"],
            "styles": [
              "src/design-tokens/index.scss",
              "src/styles.scss"
            ],
            "stylePreprocessorOptions": {
              "includePaths": ["src/design-tokens"]
            }
          }
        },
        "serve": {
          "builder": "@angular/build:dev-server",
          "options": {
            "buildTarget": "pnc-ui-accelerator:build"
          }
        }
      }
    }
  }
}
```

## Component Specifications

### Base Component Interface
```typescript
/**
 * Base interface that all common components should implement
 */
export interface BaseComponent {
  /** Unique identifier for the component instance */
  readonly id: string;
  
  /** Whether the component is disabled */
  disabled: InputSignal<boolean>;
  
  /** CSS class names to apply to the component */
  className: InputSignal<string>;
  
  /** ARIA label for accessibility */
  ariaLabel: InputSignal<string>;
}

/**
 * Interface for form input components
 */
export interface FormInputComponent<T = any> extends BaseComponent {
  /** Current value of the input */
  model: WritableSignal<T>;
  
  /** Whether the field is required */
  required: InputSignal<boolean>;
  
  /** Validation error message */
  error: Signal<string | null>;
  
  /** Whether the field has been touched by user */
  touched: Signal<boolean>;
  
  /** Value change event emitter */
  modelChange: OutputEmitterRef<T>;
  
  /** Focus event emitter */
  focus: OutputEmitterRef<void>;
  
  /** Blur event emitter */
  blur: OutputEmitterRef<void>;
}

/**
 * Interface for layout components
 */
export interface LayoutComponent extends BaseComponent {
  /** Layout configuration */
  layout: InputSignal<LayoutConfig>;
  
  /** Whether the layout is responsive */
  responsive: InputSignal<boolean>;
  
  /** Breakpoint configuration */
  breakpoints: InputSignal<BreakpointConfig>;
}
```

### Component Implementation Standards

#### Standalone Component Template
```typescript
import { Component, ChangeDetectionStrategy, signal, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'pnc-example-component',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="pnc-example-component" [class]="className()">
      <label [for]="fieldId" class="pnc-label">
        {{ label() }}
        <span *ngIf="required()" class="pnc-required" aria-label="required">*</span>
      </label>
      
      <input
        [id]="fieldId"
        [value]="model()"
        [disabled]="disabled()"
        [required]="required()"
        [attr.aria-label]="ariaLabel()"
        [attr.aria-invalid]="hasError()"
        [attr.aria-describedby]="hasError() ? errorId : undefined"
        (input)="onInput($event)"
        (focus)="onFocus()"
        (blur)="onBlur()"
        class="pnc-input"
      />
      
      <div
        *ngIf="hasError()"
        [id]="errorId"
        class="pnc-error-message"
        role="alert"
        aria-live="polite"
      >
        {{ error() }}
      </div>
    </div>
  `,
  styleUrls: ['./example-component.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.pnc-component-disabled]': 'disabled()',
    '[class.pnc-component-error]': 'hasError()',
    '[class.pnc-component-required]': 'required()'
  }
})
export class ExampleComponent implements FormInputComponent<string> {
  // Input properties using input() signal
  readonly model = input.required<string>();
  readonly disabled = input<boolean>(false);
  readonly required = input<boolean>(false);
  readonly label = input.required<string>();
  readonly className = input<string>('');
  readonly ariaLabel = input<string>('');
  
  // Output properties using output()
  readonly modelChange = output<string>();
  readonly focus = output<void>();
  readonly blur = output<void>();
  
  // Internal state using signal()
  private readonly _error = signal<string | null>(null);
  private readonly _touched = signal<boolean>(false);
  
  // Computed properties using computed()
  readonly error = this._error.asReadonly();
  readonly touched = this._touched.asReadonly();
  readonly hasError = computed(() => this._error() !== null);
  
  // Generated IDs for accessibility
  readonly id = crypto.randomUUID();
  readonly fieldId = `${this.id}-field`;
  readonly errorId = `${this.id}-error`;
  
  // Event handlers
  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const value = target.value;
    this.modelChange.emit(value);
    this.validate(value);
  }
  
  onFocus(): void {
    this.focus.emit();
  }
  
  onBlur(): void {
    this._touched.set(true);
    this.blur.emit();
  }
  
  // Validation logic
  private validate(value: string): void {
    if (this.required() && !value.trim()) {
      this._error.set('This field is required');
    } else {
      this._error.set(null);
    }
  }
}
```

#### Component SCSS Template
```scss
@import '../../../design-tokens/index.scss';

.pnc-example-component {
  display: flex;
  flex-direction: column;
  gap: var(--pnc-spacing-sm);
  
  .pnc-label {
    font-size: var(--pnc-typography-sm-size);
    font-weight: var(--pnc-typography-weight-medium);
    color: var(--pnc-color-text-primary);
    
    .pnc-required {
      color: var(--pnc-color-error);
      margin-left: var(--pnc-spacing-xs);
    }
  }
  
  .pnc-input {
    padding: var(--pnc-spacing-md);
    border: 1px solid var(--pnc-color-border);
    border-radius: var(--pnc-radius-md);
    font-size: var(--pnc-typography-base-size);
    transition: all var(--pnc-animation-duration-fast) var(--pnc-animation-easing);
    
    &:focus {
      outline: 2px solid var(--pnc-color-focus);
      outline-offset: 2px;
      border-color: var(--pnc-color-primary-500);
      box-shadow: var(--pnc-elevation-sm);
    }
    
    &:disabled {
      background-color: var(--pnc-color-surface-disabled);
      color: var(--pnc-color-text-disabled);
      cursor: not-allowed;
    }
  }
  
  .pnc-error-message {
    font-size: var(--pnc-typography-sm-size);
    color: var(--pnc-color-error);
    margin-top: var(--pnc-spacing-xs);
  }
  
  // Component states
  &.pnc-component-error {
    .pnc-input {
      border-color: var(--pnc-color-error);
      
      &:focus {
        outline-color: var(--pnc-color-error);
      }
    }
  }
  
  &.pnc-component-disabled {
    opacity: 0.6;
    pointer-events: none;
  }
}

// Responsive behavior
@media (max-width: 768px) {
  .pnc-example-component {
    .pnc-input {
      padding: var(--pnc-spacing-lg);
      font-size: var(--pnc-typography-lg-size);
    }
  }
}
```

#### Unit Test Template
```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import { ExampleComponent } from './example-component.component';

describe('ExampleComponent', () => {
  let component: ExampleComponent;
  let fixture: ComponentFixture<ExampleComponent>;
  let inputElement: HTMLInputElement;
  let debugElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExampleComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ExampleComponent);
    component = fixture.componentInstance;
    debugElement = fixture.debugElement;
    
    // Set required inputs
    fixture.componentRef.setInput('model', '');
    fixture.componentRef.setInput('label', 'Test Field');
    
    fixture.detectChanges();
    
    inputElement = debugElement.query(By.css('.pnc-input')).nativeElement;
  });

  describe('Component Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should render label correctly', () => {
      const labelElement = debugElement.query(By.css('.pnc-label')).nativeElement;
      expect(labelElement.textContent.trim()).toBe('Test Field');
    });

    it('should generate unique IDs', () => {
      expect(component.fieldId).toMatch(/^[a-f0-9-]+field$/);
      expect(component.errorId).toMatch(/^[a-f0-9-]+error$/);
    });
  });

  describe('Input Handling', () => {
    it('should emit modelChange when input changes', () => {
      spyOn(component.modelChange, 'emit');
      
      inputElement.value = 'test value';
      inputElement.dispatchEvent(new Event('input'));
      
      expect(component.modelChange.emit).toHaveBeenCalledWith('test value');
    });

    it('should emit focus event when input gains focus', () => {
      spyOn(component.focus, 'emit');
      
      inputElement.dispatchEvent(new Event('focus'));
      
      expect(component.focus.emit).toHaveBeenCalled();
    });

    it('should emit blur event and set touched when input loses focus', () => {
      spyOn(component.blur, 'emit');
      
      inputElement.dispatchEvent(new Event('blur'));
      
      expect(component.blur.emit).toHaveBeenCalled();
      expect(component.touched()).toBe(true);
    });
  });

  describe('Validation', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('required', true);
      fixture.detectChanges();
    });

    it('should show error for required empty field', () => {
      inputElement.value = '';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(component.hasError()).toBe(true);
      expect(component.error()).toBe('This field is required');
    });

    it('should clear error when valid value is entered', () => {
      // First trigger error
      inputElement.value = '';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      expect(component.hasError()).toBe(true);

      // Then provide valid value
      inputElement.value = 'valid value';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(component.hasError()).toBe(false);
      expect(component.error()).toBe(null);
    });

    it('should display error message in DOM', () => {
      inputElement.value = '';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      const errorElement = debugElement.query(By.css('.pnc-error-message'));
      expect(errorElement).toBeTruthy();
      expect(errorElement.nativeElement.textContent.trim()).toBe('This field is required');
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA attributes', () => {
      expect(inputElement.getAttribute('aria-label')).toBe('');
      expect(inputElement.getAttribute('aria-invalid')).toBe('false');
    });

    it('should set aria-invalid when there is an error', () => {
      fixture.componentRef.setInput('required', true);
      fixture.detectChanges();

      inputElement.value = '';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.getAttribute('aria-invalid')).toBe('true');
    });

    it('should associate error message with input', () => {
      fixture.componentRef.setInput('required', true);
      fixture.detectChanges();

      inputElement.value = '';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.getAttribute('aria-describedby')).toBe(component.errorId);
    });

    it('should have required attribute when required', () => {
      fixture.componentRef.setInput('required', true);
      fixture.detectChanges();

      expect(inputElement.hasAttribute('required')).toBe(true);
    });
  });

  describe('Disabled State', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('disabled', true);
      fixture.detectChanges();
    });

    it('should disable input when disabled prop is true', () => {
      expect(inputElement.disabled).toBe(true);
    });

    it('should apply disabled CSS class', () => {
      expect(debugElement.nativeElement.classList).toContain('pnc-component-disabled');
    });
  });
});
```

## JSON Schema Specifications

### Page Configuration Schema
```typescript
export interface PageConfig {
  /** Unique identifier for the page */
  readonly id: string;
  
  /** Page layout type */
  readonly layout?: LayoutKind;
  
  /** Page metadata for SEO and accessibility */
  readonly metadata?: PageMetadata;
  
  /** Page node tree */
  readonly nodes: readonly PageNode[];
  
  /** Form configuration if applicable */
  readonly form?: FormConfig;
  
  /** Custom CSS classes */
  readonly className?: string;
  
  /** Page-specific scripts */
  readonly scripts?: ScriptConfig[];
  
  /** Page theme override */
  readonly theme?: ThemeConfig;
}

export interface PageMetadata {
  /** Page title for browser and accessibility */
  readonly title: string;
  
  /** Page description for SEO and accessibility */
  readonly description: string;
  
  /** Page keywords for SEO */
  readonly keywords?: string[];
  
  /** Page version for cache busting */
  readonly version?: string;
  
  /** Last modified timestamp */
  readonly lastModified?: string;
  
  /** Page author */
  readonly author?: string;
  
  /** Canonical URL */
  readonly canonical?: string;
  
  /** Open Graph metadata */
  readonly openGraph?: OpenGraphConfig;
}

export interface PageNode {
  /** Node type (layout or component) */
  readonly type: NodeKind;
  
  /** Node properties */
  readonly props?: Record<string, unknown>;
  
  /** Child nodes for layout nodes */
  readonly children?: readonly PageNode[];
  
  /** Form bindings */
  readonly bindings?: readonly FormBinding[];
  
  /** Validation rules */
  readonly validators?: readonly ValidatorConfig[];
  
  /** Conditional display rules */
  readonly conditions?: readonly ConditionConfig[];
  
  /** Custom CSS classes */
  readonly className?: string;
  
  /** Accessibility attributes */
  readonly accessibility?: AccessibilityConfig;
  
  /** Animation configuration */
  readonly animation?: AnimationConfig;
  
  /** Responsive behavior */
  readonly responsive?: ResponsiveConfig;
}
```

### Form Configuration Schema
```typescript
export interface FormConfig {
  /** Form submission endpoint */
  readonly action?: string;
  
  /** HTTP method for submission */
  readonly method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  
  /** Form validation mode */
  readonly validationMode?: 'onChange' | 'onBlur' | 'onSubmit';
  
  /** Auto-save configuration */
  readonly autoSave?: AutoSaveConfig;
  
  /** Form submission handling */
  readonly submission?: SubmissionConfig;
  
  /** Cross-field validation rules */
  readonly crossFieldValidators?: readonly CrossFieldValidatorConfig[];
  
  /** Form sections for stepped workflows */
  readonly sections?: readonly FormSectionConfig[];
  
  /** Progress tracking */
  readonly progress?: ProgressConfig;
}

export interface FormBinding {
  /** Form control name */
  readonly formControl: string;
  
  /** Default value */
  readonly defaultValue?: unknown;
  
  /** Value transformation function */
  readonly transform?: string;
  
  /** Two-way binding configuration */
  readonly twoWay?: boolean;
  
  /** Debounce time for value changes */
  readonly debounce?: number;
  
  /** Value format/mask */
  readonly format?: string;
}

export interface ValidatorConfig {
  /** Validator type */
  readonly type: ValidatorKind;
  
  /** Validation parameters */
  readonly params?: Record<string, unknown>;
  
  /** Error message */
  readonly message: string;
  
  /** Error message parameters */
  readonly messageParams?: Record<string, unknown>;
  
  /** Validation trigger */
  readonly trigger?: 'onChange' | 'onBlur' | 'onSubmit';
  
  /** Conditional validation */
  readonly condition?: ConditionConfig;
}
```

### Component Registry Schema
```typescript
export interface ComponentRegistryEntry {
  /** Component type identifier */
  readonly type: ComponentKind;
  
  /** Angular component class */
  readonly component: Type<unknown>;
  
  /** Component configuration */
  readonly config?: ComponentConfig;
  
  /** Required properties */
  readonly requiredProps?: readonly string[];
  
  /** Optional properties with defaults */
  readonly defaultProps?: Record<string, unknown>;
  
  /** Property validation schema */
  readonly propSchema?: JsonSchema;
  
  /** Component category for organization */
  readonly category?: ComponentCategory;
  
  /** Component tags for search */
  readonly tags?: readonly string[];
  
  /** Component documentation */
  readonly documentation?: ComponentDocumentation;
}

export type ComponentKind = 
  | 'heading' | 'text' | 'link'
  | 'textField' | 'textArea' | 'select' | 'radio' | 'checkbox'
  | 'button' | 'date' | 'file'
  | 'table' | 'list' | 'card'
  | 'modal' | 'tooltip' | 'notification'
  | 'chart' | 'map' | 'media';

export type LayoutKind = 
  | 'row' | 'column' | 'grid'
  | 'section' | 'article' | 'aside'
  | 'header' | 'footer' | 'nav'
  | 'card' | 'panel' | 'tabs';

export type ValidatorKind =
  | 'required' | 'email' | 'url' | 'number'
  | 'minLength' | 'maxLength' | 'pattern'
  | 'min' | 'max' | 'range'
  | 'custom' | 'async';
```

## Design Token Implementation

### SCSS Token Structure
```scss
// _colors.scss
:root {
  // Brand Colors
  --pnc-color-primary-50: #eff6ff;
  --pnc-color-primary-100: #dbeafe;
  --pnc-color-primary-200: #bfdbfe;
  --pnc-color-primary-300: #93c5fd;
  --pnc-color-primary-400: #60a5fa;
  --pnc-color-primary-500: #3b82f6;
  --pnc-color-primary-600: #2563eb;
  --pnc-color-primary-700: #1d4ed8;
  --pnc-color-primary-800: #1e40af;
  --pnc-color-primary-900: #1e3a8a;
  --pnc-color-primary-950: #172554;

  // Semantic Colors
  --pnc-color-success: #10b981;
  --pnc-color-warning: #f59e0b;
  --pnc-color-error: #ef4444;
  --pnc-color-info: #3b82f6;

  // Neutral Colors
  --pnc-color-white: #ffffff;
  --pnc-color-black: #000000;
  --pnc-color-gray-50: #f9fafb;
  --pnc-color-gray-100: #f3f4f6;
  --pnc-color-gray-200: #e5e7eb;
  --pnc-color-gray-300: #d1d5db;
  --pnc-color-gray-400: #9ca3af;
  --pnc-color-gray-500: #6b7280;
  --pnc-color-gray-600: #4b5563;
  --pnc-color-gray-700: #374151;
  --pnc-color-gray-800: #1f2937;
  --pnc-color-gray-900: #111827;
  --pnc-color-gray-950: #030712;

  // Text Colors
  --pnc-color-text-primary: var(--pnc-color-gray-900);
  --pnc-color-text-secondary: var(--pnc-color-gray-600);
  --pnc-color-text-muted: var(--pnc-color-gray-400);
  --pnc-color-text-disabled: var(--pnc-color-gray-300);
  --pnc-color-text-inverse: var(--pnc-color-white);

  // Background Colors
  --pnc-color-bg-primary: var(--pnc-color-white);
  --pnc-color-bg-secondary: var(--pnc-color-gray-50);
  --pnc-color-bg-muted: var(--pnc-color-gray-100);
  --pnc-color-bg-disabled: var(--pnc-color-gray-100);
  --pnc-color-bg-overlay: rgba(0, 0, 0, 0.5);

  // Border Colors
  --pnc-color-border: var(--pnc-color-gray-200);
  --pnc-color-border-muted: var(--pnc-color-gray-100);
  --pnc-color-border-focus: var(--pnc-color-primary-500);
  --pnc-color-border-error: var(--pnc-color-error);

  // Focus Colors
  --pnc-color-focus: var(--pnc-color-primary-500);
  --pnc-color-focus-ring: rgba(59, 130, 246, 0.5);
}

// Dark theme support
[data-theme="dark"] {
  --pnc-color-text-primary: var(--pnc-color-gray-100);
  --pnc-color-text-secondary: var(--pnc-color-gray-300);
  --pnc-color-text-muted: var(--pnc-color-gray-500);
  --pnc-color-text-disabled: var(--pnc-color-gray-600);
  --pnc-color-text-inverse: var(--pnc-color-gray-900);

  --pnc-color-bg-primary: var(--pnc-color-gray-900);
  --pnc-color-bg-secondary: var(--pnc-color-gray-800);
  --pnc-color-bg-muted: var(--pnc-color-gray-700);
  --pnc-color-bg-disabled: var(--pnc-color-gray-800);

  --pnc-color-border: var(--pnc-color-gray-700);
  --pnc-color-border-muted: var(--pnc-color-gray-800);
}
```

### Typography Token Implementation
```scss
// _typography.scss
:root {
  // Font Families
  --pnc-font-family-sans: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --pnc-font-family-serif: 'Georgia', 'Times New Roman', serif;
  --pnc-font-family-mono: 'JetBrains Mono', 'Fira Code', monospace;

  // Font Weights
  --pnc-font-weight-thin: 100;
  --pnc-font-weight-light: 300;
  --pnc-font-weight-normal: 400;
  --pnc-font-weight-medium: 500;
  --pnc-font-weight-semibold: 600;
  --pnc-font-weight-bold: 700;
  --pnc-font-weight-extrabold: 800;
  --pnc-font-weight-black: 900;

  // Font Sizes
  --pnc-font-size-xs: 0.75rem;    // 12px
  --pnc-font-size-sm: 0.875rem;   // 14px
  --pnc-font-size-base: 1rem;     // 16px
  --pnc-font-size-lg: 1.125rem;   // 18px
  --pnc-font-size-xl: 1.25rem;    // 20px
  --pnc-font-size-2xl: 1.5rem;    // 24px
  --pnc-font-size-3xl: 1.875rem;  // 30px
  --pnc-font-size-4xl: 2.25rem;   // 36px
  --pnc-font-size-5xl: 3rem;      // 48px
  --pnc-font-size-6xl: 3.75rem;   // 60px
  --pnc-font-size-7xl: 4.5rem;    // 72px
  --pnc-font-size-8xl: 6rem;      // 96px
  --pnc-font-size-9xl: 8rem;      // 128px

  // Line Heights
  --pnc-line-height-none: 1;
  --pnc-line-height-tight: 1.25;
  --pnc-line-height-snug: 1.375;
  --pnc-line-height-normal: 1.5;
  --pnc-line-height-relaxed: 1.625;
  --pnc-line-height-loose: 2;

  // Heading Typography
  --pnc-typography-h1-size: var(--pnc-font-size-5xl);
  --pnc-typography-h1-weight: var(--pnc-font-weight-bold);
  --pnc-typography-h1-line-height: var(--pnc-line-height-tight);
  --pnc-typography-h1-letter-spacing: -0.025em;

  --pnc-typography-h2-size: var(--pnc-font-size-4xl);
  --pnc-typography-h2-weight: var(--pnc-font-weight-semibold);
  --pnc-typography-h2-line-height: var(--pnc-line-height-tight);
  --pnc-typography-h2-letter-spacing: -0.025em;

  --pnc-typography-h3-size: var(--pnc-font-size-3xl);
  --pnc-typography-h3-weight: var(--pnc-font-weight-semibold);
  --pnc-typography-h3-line-height: var(--pnc-line-height-snug);
  --pnc-typography-h3-letter-spacing: -0.025em;

  --pnc-typography-h4-size: var(--pnc-font-size-2xl);
  --pnc-typography-h4-weight: var(--pnc-font-weight-medium);
  --pnc-typography-h4-line-height: var(--pnc-line-height-snug);

  --pnc-typography-h5-size: var(--pnc-font-size-xl);
  --pnc-typography-h5-weight: var(--pnc-font-weight-medium);
  --pnc-typography-h5-line-height: var(--pnc-line-height-normal);

  --pnc-typography-h6-size: var(--pnc-font-size-lg);
  --pnc-typography-h6-weight: var(--pnc-font-weight-medium);
  --pnc-typography-h6-line-height: var(--pnc-line-height-normal);

  // Body Typography
  --pnc-typography-body-large-size: var(--pnc-font-size-lg);
  --pnc-typography-body-large-weight: var(--pnc-font-weight-normal);
  --pnc-typography-body-large-line-height: var(--pnc-line-height-relaxed);

  --pnc-typography-body-size: var(--pnc-font-size-base);
  --pnc-typography-body-weight: var(--pnc-font-weight-normal);
  --pnc-typography-body-line-height: var(--pnc-line-height-normal);

  --pnc-typography-body-small-size: var(--pnc-font-size-sm);
  --pnc-typography-body-small-weight: var(--pnc-font-weight-normal);
  --pnc-typography-body-small-line-height: var(--pnc-line-height-normal);

  // Caption Typography
  --pnc-typography-caption-size: var(--pnc-font-size-xs);
  --pnc-typography-caption-weight: var(--pnc-font-weight-normal);
  --pnc-typography-caption-line-height: var(--pnc-line-height-normal);
}

// Typography mixins
@mixin heading-1 {
  font-family: var(--pnc-font-family-sans);
  font-size: var(--pnc-typography-h1-size);
  font-weight: var(--pnc-typography-h1-weight);
  line-height: var(--pnc-typography-h1-line-height);
  letter-spacing: var(--pnc-typography-h1-letter-spacing);
}

@mixin heading-2 {
  font-family: var(--pnc-font-family-sans);
  font-size: var(--pnc-typography-h2-size);
  font-weight: var(--pnc-typography-h2-weight);
  line-height: var(--pnc-typography-h2-line-height);
  letter-spacing: var(--pnc-typography-h2-letter-spacing);
}

@mixin body-text {
  font-family: var(--pnc-font-family-sans);
  font-size: var(--pnc-typography-body-size);
  font-weight: var(--pnc-typography-body-weight);
  line-height: var(--pnc-typography-body-line-height);
}

@mixin caption-text {
  font-family: var(--pnc-font-family-sans);
  font-size: var(--pnc-typography-caption-size);
  font-weight: var(--pnc-typography-caption-weight);
  line-height: var(--pnc-typography-caption-line-height);
}
```

### TypeScript Token Export
```typescript
// tokens.ts
export const DESIGN_TOKENS = {
  colors: {
    primary: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a',
      950: '#172554'
    },
    semantic: {
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#3b82f6'
    },
    text: {
      primary: 'var(--pnc-color-text-primary)',
      secondary: 'var(--pnc-color-text-secondary)',
      muted: 'var(--pnc-color-text-muted)',
      disabled: 'var(--pnc-color-text-disabled)',
      inverse: 'var(--pnc-color-text-inverse)'
    }
  },
  
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.5rem',
    '2xl': '2rem',
    '3xl': '3rem',
    '4xl': '4rem',
    '5xl': '5rem'
  },
  
  typography: {
    fontFamily: {
      sans: 'var(--pnc-font-family-sans)',
      serif: 'var(--pnc-font-family-serif)',
      mono: 'var(--pnc-font-family-mono)'
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem'
    },
    fontWeight: {
      thin: 100,
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
      black: 900
    }
  },
  
  borderRadius: {
    none: '0',
    sm: '0.125rem',
    base: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    '3xl': '1.5rem',
    full: '9999px'
  },
  
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    none: '0 0 #0000'
  },
  
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px'
  },
  
  zIndex: {
    auto: 'auto',
    0: 0,
    10: 10,
    20: 20,
    30: 30,
    40: 40,
    50: 50,
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modalBackdrop: 1040,
    modal: 1050,
    popover: 1060,
    tooltip: 1070
  },
  
  animation: {
    duration: {
      fast: '150ms',
      base: '250ms',
      slow: '350ms',
      slower: '500ms'
    },
    easing: {
      linear: 'linear',
      ease: 'ease',
      easeIn: 'ease-in',
      easeOut: 'ease-out',
      easeInOut: 'ease-in-out',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
    }
  }
} as const;

// Type exports for better TypeScript support
export type ColorToken = keyof typeof DESIGN_TOKENS.colors;
export type SpacingToken = keyof typeof DESIGN_TOKENS.spacing;
export type TypographyToken = keyof typeof DESIGN_TOKENS.typography;
export type ShadowToken = keyof typeof DESIGN_TOKENS.shadows;
export type BreakpointToken = keyof typeof DESIGN_TOKENS.breakpoints;
export type ZIndexToken = keyof typeof DESIGN_TOKENS.zIndex;
export type AnimationToken = keyof typeof DESIGN_TOKENS.animation;

// Utility functions for runtime token access
export function getColorToken(path: string): string {
  return `var(--pnc-color-${path.replace(/\./g, '-')})`;
}

export function getSpacingToken(size: SpacingToken): string {
  return `var(--pnc-spacing-${String(size)})`;
}

export function getTypographyToken(property: string, variant: string): string {
  return `var(--pnc-typography-${variant}-${property})`;
}

// Theme context for components
export interface ThemeContext {
  colors: typeof DESIGN_TOKENS.colors;
  spacing: typeof DESIGN_TOKENS.spacing;
  typography: typeof DESIGN_TOKENS.typography;
  shadows: typeof DESIGN_TOKENS.shadows;
  currentTheme: 'light' | 'dark';
  breakpoint: BreakpointToken;
}
```

This comprehensive technical specification provides detailed implementation guidelines, standards, and patterns for the PNC UI Accelerator project. It ensures consistency across development, maintainability, and scalability as the project grows.
