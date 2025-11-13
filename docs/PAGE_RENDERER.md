# Page Renderer Documentation

The PNC UI Accelerator includes a powerful dynamic page rendering engine that allows for JSON-driven page composition.

## Overview

The page renderer system enables:
- Dynamic page composition through JSON configuration
- Reusable component library
- Flexible layout system
- Runtime page updates

## Architecture

### Core Components

1. **PageRendererService**
```typescript
@Injectable({
  providedIn: 'root'
})
export class PageRendererService {
  loadPageConfig(pageId: string): Observable<DynamicPageConfig>;
  renderPage(config: DynamicPageConfig): void;
}
```

2. **DynamicPageConfig Interface**
```typescript
interface DynamicPageConfig {
  layout: string;
  components: {
    type: string;
    props: Record<string, any>;
    children?: DynamicPageConfig[];
  }[];
}
```

## JSON Configuration

### Basic Structure
```json
{
  "layout": "default",
  "components": [
    {
      "type": "header",
      "props": {
        "title": "Welcome"
      }
    },
    {
      "type": "section",
      "props": {
        "className": "content-area"
      },
      "children": [
        {
          "type": "card",
          "props": {
            "title": "Feature"
          }
        }
      ]
    }
  ]
}
```

## Component Registry

### Registration
```typescript
@Injectable({
  providedIn: 'root'
})
export class ComponentRegistry {
  private components = new Map<string, Type<any>>();

  register(type: string, component: Type<any>): void {
    this.components.set(type, component);
  }

  get(type: string): Type<any> | undefined {
    return this.components.get(type);
  }
}
```

### Component Mapping
```typescript
// Register components
componentRegistry.register('header', HeaderComponent);
componentRegistry.register('card', CardComponent);
componentRegistry.register('button', ButtonComponent);
```

## Layout System

### Layout Types
1. **Default Layout**
   - Standard page structure
   - Header/footer areas
   - Content section

2. **Dashboard Layout**
   - Grid-based layout
   - Widget areas
   - Sidebar options

3. **Custom Layouts**
   - User-defined layouts
   - Flexible grid systems
   - Responsive configurations

## Usage Examples

### Basic Page
```json
{
  "layout": "default",
  "components": [
    {
      "type": "header",
      "props": {
        "title": "Dashboard",
        "subtitle": "Welcome back"
      }
    },
    {
      "type": "card",
      "props": {
        "title": "Statistics",
        "elevation": 2
      },
      "children": [
        {
          "type": "chart",
          "props": {
            "type": "bar",
            "data": "..."
          }
        }
      ]
    }
  ]
}
```

### Form Page
```json
{
  "layout": "form",
  "components": [
    {
      "type": "form",
      "props": {
        "id": "userForm",
        "submitUrl": "/api/users"
      },
      "children": [
        {
          "type": "textField",
          "props": {
            "label": "Name",
            "required": true
          }
        },
        {
          "type": "button",
          "props": {
            "label": "Submit",
            "type": "submit"
          }
        }
      ]
    }
  ]
}
```

## Advanced Features

### Data Binding
```json
{
  "type": "dataTable",
  "props": {
    "dataSource": "@/api/users",
    "columns": [
      {
        "field": "name",
        "header": "Name"
      },
      {
        "field": "email",
        "header": "Email"
      }
    ]
  }
}
```

### Event Handling
```json
{
  "type": "button",
  "props": {
    "label": "Click Me",
    "events": {
      "click": {
        "action": "navigate",
        "params": {
          "route": "/details"
        }
      }
    }
  }
}
```

## Performance Optimization

1. **Lazy Loading**
   - Component lazy loading
   - Configuration caching
   - Asset optimization

2. **Caching Strategy**
   - Page configuration caching
   - Component instance reuse
   - Resource caching

3. **Runtime Optimization**
   - Virtual scrolling
   - Incremental rendering
   - Change detection optimization

## Security Considerations

1. **Input Validation**
   - JSON schema validation
   - Property type checking
   - Security sanitization

2. **Access Control**
   - Component permissions
   - Data access rules
   - Action restrictions

## Error Handling

1. **Configuration Errors**
   - Schema validation
   - Missing components
   - Invalid properties

2. **Runtime Errors**
   - Component failures
   - Data loading errors
   - Action execution errors

## Testing

### Unit Tests
```typescript
describe('PageRendererService', () => {
  it('should load page configuration', () => {
    // Test implementation
  });

  it('should render components', () => {
    // Test implementation
  });
});
```

### Integration Tests
- Component integration
- Layout rendering
- Data flow testing

## Best Practices

1. **Component Design**
   - Keep components pure
   - Implement proper interfaces
   - Follow single responsibility

2. **Configuration Management**
   - Version control configs
   - Document schema changes
   - Maintain backwards compatibility

3. **Performance**
   - Optimize component loading
   - Implement proper caching
   - Monitor rendering performance

## Future Enhancements

1. **Planned Features**
   - Visual page builder
   - Real-time preview
   - Version control
   - A/B testing support

2. **Improvements**
   - Enhanced performance
   - Better error handling
   - Extended component library

## Additional Resources

- [JSON Schema Documentation](https://json-schema.org/)
- [Angular Dynamic Component Loading](https://angular.io/guide/dynamic-component-loader)
- [Web Components Specification](https://www.webcomponents.org/)