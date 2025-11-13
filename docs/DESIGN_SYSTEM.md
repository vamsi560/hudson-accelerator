# Design System Documentation

The PNC UI Accelerator implements a comprehensive design system using SCSS tokens and custom components.

## Design Tokens

### Colors
```scss
$color-primary: #1976d2;
$color-accent: #ff4081;
$color-warn: #f44336;
```

### Typography
```scss
$font-family-base: "Roboto", "Helvetica Neue", sans-serif;
$font-size-base: 16px;
$line-height-base: 1.5;

// Font Sizes
$font-size-xs: 0.75rem;    // 12px
$font-size-sm: 0.875rem;   // 14px
$font-size-md: 1rem;       // 16px
$font-size-lg: 1.25rem;    // 20px
$font-size-xl: 1.5rem;     // 24px
```

### Spacing
```scss
$spacing-base: 8px;
$spacing-xs: $spacing-base / 2;    // 4px
$spacing-sm: $spacing-base;        // 8px
$spacing-md: $spacing-base * 2;    // 16px
$spacing-lg: $spacing-base * 3;    // 24px
$spacing-xl: $spacing-base * 4;    // 32px
```

## Component Themes

### Using Design Tokens

1. **Import Tokens**
```scss
@use '@design-tokens/tokens' as *;
```

2. **Apply in Components**
```scss
.my-component {
  padding: $spacing-md;
  font-size: $font-size-md;
  color: $color-primary;
}
```

## Layout System

### Grid System
- 12-column grid
- Responsive breakpoints
- Flexbox utilities

### Spacing
- Consistent spacing scale
- Margin and padding utilities
- Layout components

## Components

### Button Variants
```scss
.btn {
  &--primary {
    background: $color-primary;
  }
  
  &--accent {
    background: $color-accent;
  }
  
  &--warn {
    background: $color-warn;
  }
}
```

### Card Components
```scss
.card {
  box-shadow: $shadow-md;
  border-radius: $border-radius-md;
  padding: $spacing-md;
}
```

## Responsive Design

### Breakpoints
```scss
$breakpoints: (
  'sm': 576px,
  'md': 768px,
  'lg': 992px,
  'xl': 1200px,
  'xxl': 1400px
);
```

### Media Queries
```scss
@mixin respond-to($breakpoint) {
  @media (min-width: map-get($breakpoints, $breakpoint)) {
    @content;
  }
}
```

## Animation System

### Transitions
```scss
$transition-fast: 150ms ease-in-out;
$transition-normal: 250ms ease-in-out;
$transition-slow: 350ms ease-in-out;
```

### Animations
- Fade effects
- Slide transitions
- Scale animations

## Accessibility

### Color Contrast
- WCAG 2.1 compliant
- Accessible color combinations
- High contrast modes

### Focus States
```scss
:focus {
  outline: 2px solid $color-primary;
  outline-offset: 2px;
}
```

## Icons & Assets

### Icon System
- SVG icon library
- Icon sizes
- Icon colors

### Asset Management
- Image optimization
- Asset organization
- Loading strategies

## Best Practices

1. **Consistency**
   - Use design tokens consistently
   - Follow naming conventions
   - Maintain component patterns

2. **Maintenance**
   - Document changes
   - Version control
   - Regular audits

3. **Performance**
   - Optimize CSS
   - Reduce bundle size
   - Efficient selectors

## Usage Guidelines

### Component Creation
```typescript
@Component({
  selector: 'app-button',
  template: `
    <button class="btn" [class]="variant">
      <ng-content></ng-content>
    </button>
  `,
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent {
  @Input() variant: 'primary' | 'accent' | 'warn' = 'primary';
}
```

### Style Implementation
```scss
// Component styles
:host {
  display: block;
  margin: $spacing-md 0;
}

.btn {
  font-family: $font-family-base;
  font-size: $font-size-md;
  padding: $spacing-sm $spacing-md;
  border-radius: $border-radius-sm;
  transition: $transition-normal;
}
```

## Theme Customization

### Custom Themes
```scss
// Create custom theme
$custom-theme: (
  'primary': #007bff,
  'accent': #28a745,
  'warn': #dc3545
);

// Apply theme
@mixin apply-theme($theme) {
  // Theme implementation
}
```

## Documentation Tools

1. **Storybook Integration**
   - Component documentation
   - Visual testing
   - Interactive examples

2. **Style Guide**
   - Design principles
   - Component usage
   - Code examples

## Future Enhancements

1. **Planned Features**
   - Dark mode support
   - RTL support
   - Additional themes

2. **Improvements**
   - Performance optimization
   - Accessibility enhancements
   - Mobile-first approach

## Additional Resources

- [Material Design Guidelines](https://material.io/design)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Sass Documentation](https://sass-lang.com/documentation)