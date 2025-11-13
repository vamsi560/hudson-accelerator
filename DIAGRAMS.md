# PNC UI Accelerator - Technical Diagrams

## System Architecture Overview

```mermaid
graph TB
    subgraph "Browser Layer"
        Browser[Web Browser]
        DevTools[Developer Tools]
    end
    
    subgraph "Angular Application"
        subgraph "Core Architecture"
            App[App Component]
            Router[Angular Router]
            Services[Core Services]
        end
        
        subgraph "Layout System"
            HamburgerLayout[Hamburger Layout]
            SidebarLayout[Sidebar Layout]
            Header[Header Component]
            Footer[Footer Component]
            StepperNav[Stepper Navigation]
        end
        
        subgraph "Page Rendering Engine"
            PageRenderer[Page Renderer Component]
            RendererService[Renderer Service]
            ComponentRegistry[Component Registry]
            RendererOutlet[Renderer Outlet]
            RendererContext[Renderer Context]
        end
        
        subgraph "Common Components"
            Button[Button Component]
            TextField[Text Field Component]
            RadioGroup[Radio Group Component]
            SelectDropdown[Select Dropdown]
            DatePicker[Date Picker]
            FileUpload[File Upload]
        end
        
        subgraph "Dynamic Components"
            DynamicButton[Dynamic Button]
            DynamicTextField[Dynamic Text Field]
            DynamicRadio[Dynamic Radio]
            DynamicSelect[Dynamic Select]
        end
        
        subgraph "Feature Modules"
            MedispaFeature[MediSpa Feature]
            HomeFeature[Home Feature]
            FNOLFeature[FNOL Feature]
        end
    end
    
    subgraph "Asset Layer"
        subgraph "JSON Configurations"
            PageManifest[page-config.json]
            MedispaConfig[medispa-customer-info.json]
            HomeConfig[home.json]
            FNOLConfig[fnol.json]
        end
        
        subgraph "Design System"
            ColorTokens[Color Tokens]
            TypographyTokens[Typography Tokens]
            SpacingTokens[Spacing Tokens]
            ElevationTokens[Elevation Tokens]
            AnimationTokens[Animation Tokens]
        end
    end
    
    subgraph "Development Tools"
        TypeScript[TypeScript Compiler]
        SCSS[SCSS Preprocessor]
        ESLint[ESLint]
        Jest[Jest Testing]
        Webpack[Webpack Bundler]
    end
    
    %% Connections
    Browser --> App
    App --> Router
    Router --> HamburgerLayout
    Router --> SidebarLayout
    Router --> FeatureModules
    
    HamburgerLayout --> Header
    HamburgerLayout --> Footer
    HamburgerLayout --> StepperNav
    HamburgerLayout --> PageRenderer
    
    SidebarLayout --> Header
    SidebarLayout --> Footer
    SidebarLayout --> StepperNav
    SidebarLayout --> PageRenderer
    
    PageRenderer --> RendererService
    PageRenderer --> RendererOutlet
    PageRenderer --> RendererContext
    
    RendererOutlet --> ComponentRegistry
    ComponentRegistry --> DynamicComponents
    ComponentRegistry --> CommonComponents
    
    RendererService --> PageManifest
    RendererService --> JSONConfigurations
    
    CommonComponents --> DesignSystem
    DynamicComponents --> DesignSystem
    HamburgerLayout --> DesignSystem
    SidebarLayout --> DesignSystem
    
    FeatureModules --> PageRenderer
    FeatureModules --> DesignSystem
    
    TypeScript --> Browser
    SCSS --> Browser
    DesignSystem --> SCSS
    
    classDef browser fill:#e3f2fd,stroke:#1976d2
    classDef core fill:#e8f5e8,stroke:#388e3c
    classDef layout fill:#fff3e0,stroke:#f57c00
    classDef rendering fill:#f3e5f5,stroke:#7b1fa2
    classDef components fill:#fce4ec,stroke:#c2185b
    classDef features fill:#e0f2e1,stroke:#2e7d32
    classDef assets fill:#fff8e1,stroke:#fbc02d
    classDef tools fill:#e8eaf6,stroke:#3f51b5
    
    class Browser,DevTools browser
    class App,Router,Services core
    class HamburgerLayout,SidebarLayout,Header,Footer,StepperNav layout
    class PageRenderer,RendererService,ComponentRegistry,RendererOutlet,RendererContext rendering
    class Button,TextField,RadioGroup,SelectDropdown,DatePicker,FileUpload,DynamicButton,DynamicTextField,DynamicRadio,DynamicSelect components
    class MedispaFeature,HomeFeature,FNOLFeature features
    class PageManifest,MedispaConfig,HomeConfig,FNOLConfig,ColorTokens,TypographyTokens,SpacingTokens,ElevationTokens,AnimationTokens assets
    class TypeScript,SCSS,ESLint,Jest,Webpack tools
```

## Data Flow Architecture

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant App
    participant Router
    participant Layout
    participant PageRenderer
    participant RendererService
    participant HTTP
    participant Assets
    participant ComponentRegistry
    participant DynamicComponent
    participant FormControl
    
    User->>Browser: Navigate to /medispa/customer-information
    Browser->>App: Route change event
    App->>Router: Process route
    Router->>Layout: Load MedispaCustomerInfoComponent
    Layout->>PageRenderer: Initialize with pageId="medispa-customer-information"
    
    PageRenderer->>RendererService: loadPageConfig(pageId)
    RendererService->>HTTP: Check cache
    
    alt Cache Miss
        RendererService->>HTTP: GET /assets/json-pages/page-config.json
        HTTP->>Assets: Fetch manifest
        Assets-->>HTTP: Return manifest
        RendererService->>HTTP: GET /assets/json-pages/medispa-customer-info.json
        HTTP->>Assets: Fetch page config
        Assets-->>HTTP: Return page configuration
        RendererService->>RendererService: Normalize and cache config
    else Cache Hit
        RendererService->>RendererService: Return cached config
    end
    
    RendererService-->>PageRenderer: PageConfig with nodes
    PageRenderer->>PageRenderer: Build reactive form structure
    PageRenderer->>PageRenderer: Initialize form controls
    
    loop For each node in config
        PageRenderer->>ComponentRegistry: Resolve component type
        ComponentRegistry-->>PageRenderer: Component class
        PageRenderer->>DynamicComponent: Create component instance
        DynamicComponent->>FormControl: Bind to form control
        DynamicComponent-->>PageRenderer: Rendered component
    end
    
    PageRenderer-->>Layout: Complete page structure
    Layout-->>App: Rendered page
    App-->>Browser: Update DOM
    Browser-->>User: Display form
    
    User->>Browser: Interact with form field
    Browser->>DynamicComponent: Input event
    DynamicComponent->>FormControl: Update value
    FormControl->>FormControl: Run validation
    FormControl->>PageRenderer: Emit value change
    PageRenderer->>PageRenderer: Update component state
    PageRenderer-->>Browser: Trigger change detection
    Browser-->>User: Update UI with validation state
```

## Component Interaction Flow

```mermaid
graph LR
    subgraph "User Interactions"
        Click[Click Event]
        Input[Input Event]
        Focus[Focus Event]
        Blur[Blur Event]
        KeyPress[Key Press]
    end
    
    subgraph "Component Layer"
        DynamicComponent[Dynamic Component]
        CommonComponent[Common Component]
        FormControl[Form Control]
        ValidationService[Validation Service]
    end
    
    subgraph "State Management"
        ComponentState[Component State Signal]
        FormState[Form State Signal]
        ValidationState[Validation State Signal]
        ComputedValues[Computed Values]
    end
    
    subgraph "Rendering System"
        ChangeDetection[Change Detection]
        DOM[DOM Updates]
        ARIA[ARIA Attributes]
        CSS[CSS Classes]
    end
    
    subgraph "Side Effects"
        Navigation[Navigation]
        API[API Calls]
        Storage[Local Storage]
        Analytics[Analytics Events]
    end
    
    %% User Interactions to Components
    Click --> DynamicComponent
    Input --> DynamicComponent
    Focus --> DynamicComponent
    Blur --> DynamicComponent
    KeyPress --> DynamicComponent
    
    %% Component Processing
    DynamicComponent --> CommonComponent
    CommonComponent --> FormControl
    FormControl --> ValidationService
    
    %% State Updates
    DynamicComponent --> ComponentState
    FormControl --> FormState
    ValidationService --> ValidationState
    ComponentState --> ComputedValues
    FormState --> ComputedValues
    ValidationState --> ComputedValues
    
    %% Rendering Updates
    ComputedValues --> ChangeDetection
    ChangeDetection --> DOM
    ChangeDetection --> ARIA
    ChangeDetection --> CSS
    
    %% Side Effects
    ComputedValues --> Navigation
    ComputedValues --> API
    ComputedValues --> Storage
    ComputedValues --> Analytics
    
    classDef interaction fill:#e3f2fd,stroke:#1976d2
    classDef component fill:#e8f5e8,stroke:#388e3c
    classDef state fill:#fff3e0,stroke:#f57c00
    classDef render fill:#f3e5f5,stroke:#7b1fa2
    classDef effect fill:#fce4ec,stroke:#c2185b
    
    class Click,Input,Focus,Blur,KeyPress interaction
    class DynamicComponent,CommonComponent,FormControl,ValidationService component
    class ComponentState,FormState,ValidationState,ComputedValues state
    class ChangeDetection,DOM,ARIA,CSS render
    class Navigation,API,Storage,Analytics effect
```

## Design Token Flow

```mermaid
graph TD
    subgraph "Design System Source"
        Figma[Figma Design Files]
        DesignSpecs[Design Specifications]
        BrandGuidelines[Brand Guidelines]
    end
    
    subgraph "Token Generation"
        TokenExtraction[Token Extraction Process]
        TokenValidation[Token Validation]
        TokenNormalization[Token Normalization]
    end
    
    subgraph "Token Files"
        ColorsScss[_colors.scss]
        TypographyScss[_typography.scss]
        SpacingScss[_spacing.scss]
        ElevationScss[_elevation.scss]
        AnimationsScss[_animations.scss]
        IndexScss[index.scss]
        TokensTs[tokens.ts]
    end
    
    subgraph "Build Process"
        SCSSCompiler[SCSS Compiler]
        TypeScriptCompiler[TypeScript Compiler]
        PostCSS[PostCSS Processing]
        CSSOptimization[CSS Optimization]
    end
    
    subgraph "Runtime Usage"
        CSSVariables[CSS Custom Properties]
        TypeScriptConstants[TypeScript Constants]
        ComponentStyles[Component Styles]
        DynamicStyling[Dynamic Styling]
    end
    
    subgraph "Component Consumption"
        LayoutComponents[Layout Components]
        CommonComponents[Common Components]
        DynamicComponents[Dynamic Components]
        FeatureComponents[Feature Components]
    end
    
    subgraph "Output"
        CompiledCSS[Compiled CSS]
        BundledJS[Bundled JavaScript]
        SourceMaps[Source Maps]
        Documentation[Style Documentation]
    end
    
    %% Source to Generation
    Figma --> TokenExtraction
    DesignSpecs --> TokenExtraction
    BrandGuidelines --> TokenExtraction
    
    TokenExtraction --> TokenValidation
    TokenValidation --> TokenNormalization
    
    %% Generation to Files
    TokenNormalization --> ColorsScss
    TokenNormalization --> TypographyScss
    TokenNormalization --> SpacingScss
    TokenNormalization --> ElevationScss
    TokenNormalization --> AnimationsScss
    
    ColorsScss --> IndexScss
    TypographyScss --> IndexScss
    SpacingScss --> IndexScss
    ElevationScss --> IndexScss
    AnimationsScss --> IndexScss
    
    IndexScss --> TokensTs
    
    %% Build Process
    IndexScss --> SCSSCompiler
    TokensTs --> TypeScriptCompiler
    SCSSCompiler --> PostCSS
    PostCSS --> CSSOptimization
    
    %% Runtime Usage
    CSSOptimization --> CSSVariables
    TypeScriptCompiler --> TypeScriptConstants
    CSSVariables --> ComponentStyles
    TypeScriptConstants --> DynamicStyling
    
    %% Component Consumption
    ComponentStyles --> LayoutComponents
    ComponentStyles --> CommonComponents
    ComponentStyles --> DynamicComponents
    ComponentStyles --> FeatureComponents
    
    DynamicStyling --> LayoutComponents
    DynamicStyling --> CommonComponents
    DynamicStyling --> DynamicComponents
    DynamicStyling --> FeatureComponents
    
    %% Output Generation
    LayoutComponents --> CompiledCSS
    CommonComponents --> CompiledCSS
    DynamicComponents --> CompiledCSS
    FeatureComponents --> CompiledCSS
    
    TypeScriptConstants --> BundledJS
    CompiledCSS --> SourceMaps
    BundledJS --> SourceMaps
    
    TokensTs --> Documentation
    IndexScss --> Documentation
    
    classDef source fill:#e3f2fd,stroke:#1976d2
    classDef generation fill:#e8f5e8,stroke:#388e3c
    classDef files fill:#fff3e0,stroke:#f57c00
    classDef build fill:#f3e5f5,stroke:#7b1fa2
    classDef runtime fill:#fce4ec,stroke:#c2185b
    classDef components fill:#e0f2e1,stroke:#2e7d32
    classDef output fill:#fff8e1,stroke:#fbc02d
    
    class Figma,DesignSpecs,BrandGuidelines source
    class TokenExtraction,TokenValidation,TokenNormalization generation
    class ColorsScss,TypographyScss,SpacingScss,ElevationScss,AnimationsScss,IndexScss,TokensTs files
    class SCSSCompiler,TypeScriptCompiler,PostCSS,CSSOptimization build
    class CSSVariables,TypeScriptConstants,ComponentStyles,DynamicStyling runtime
    class LayoutComponents,CommonComponents,DynamicComponents,FeatureComponents components
    class CompiledCSS,BundledJS,SourceMaps,Documentation output
```

## Form Validation Flow

```mermaid
stateDiagram-v2
    [*] --> Initial
    
    Initial --> Pristine : Component Mount
    Pristine --> Touched : User Interaction
    
    Touched --> Validating : Input Change
    Validating --> Valid : All Validators Pass
    Validating --> Invalid : Validator Fails
    
    Valid --> Validating : Input Change
    Invalid --> Validating : Input Change
    
    Invalid --> ShowingErrors : Display Validation Messages
    ShowingErrors --> Validating : User Correction
    
    Valid --> Submitting : Form Submit
    Invalid --> PreventSubmit : Form Submit Attempt
    PreventSubmit --> ShowingErrors : Show All Errors
    
    Submitting --> Success : Submission Complete
    Submitting --> Error : Submission Failed
    
    Success --> [*]
    Error --> Invalid : Return to Form
    
    note right of Validating
        Runs synchronous validators:
        - required
        - email
        - pattern
        - custom rules
    end note
    
    note right of ShowingErrors
        Displays:
        - Field-level errors
        - Cross-field validation
        - Accessibility announcements
    end note
```

## Responsive Layout Breakpoints

```mermaid
graph LR
    subgraph "Mobile First Approach"
        Mobile["Mobile<br/>< 768px<br/>🔹 Single column<br/>🔹 Hamburger menu<br/>🔹 Touch optimized<br/>🔹 Minimal chrome"]
        
        Tablet["Tablet<br/>768px - 1024px<br/>🔹 Two columns<br/>🔹 Hamburger/sidebar<br/>🔹 Larger touch targets<br/>🔹 Optimized spacing"]
        
        Desktop["Desktop<br/>1024px - 1440px<br/>🔹 Multi-column<br/>🔹 Sidebar navigation<br/>🔹 Mouse interactions<br/>🔹 Dense information"]
        
        Large["Large Desktop<br/>> 1440px<br/>🔹 Max-width container<br/>🔹 Enhanced sidebar<br/>🔹 Additional panels<br/>🔹 Rich interactions"]
    end
    
    subgraph "Layout Components"
        HamburgerLayout["Hamburger Layout<br/>🔹 Primary: Mobile/Tablet<br/>🔹 Slide-out navigation<br/>🔹 Overlay interaction<br/>🔹 Progressive enhancement"]
        
        SidebarLayout["Sidebar Layout<br/>🔹 Primary: Desktop/Large<br/>🔹 Persistent navigation<br/>🔹 Fixed positioning<br/>🔹 Graceful degradation"]
    end
    
    subgraph "Adaptive Features"
        Navigation["Navigation Patterns<br/>🔹 Collapsible menus<br/>🔹 Progressive disclosure<br/>🔹 Context-aware actions<br/>🔹 Keyboard shortcuts"]
        
        Typography["Typography Scaling<br/>🔹 Fluid font sizes<br/>🔹 Readable line lengths<br/>🔹 Appropriate contrast<br/>🔹 Zoom compatibility"]
        
        Spacing["Spacing System<br/>🔹 Proportional scaling<br/>🔹 Touch target sizes<br/>🔹 Content breathing room<br/>🔹 Visual hierarchy"]
    end
    
    Mobile --> Tablet
    Tablet --> Desktop
    Desktop --> Large
    
    Mobile -.-> HamburgerLayout
    Tablet -.-> HamburgerLayout
    Desktop -.-> SidebarLayout
    Large -.-> SidebarLayout
    
    HamburgerLayout --> Navigation
    SidebarLayout --> Navigation
    
    Mobile --> Typography
    Tablet --> Typography
    Desktop --> Typography
    Large --> Typography
    
    Mobile --> Spacing
    Tablet --> Spacing
    Desktop --> Spacing
    Large --> Spacing
    
    classDef mobile fill:#e3f2fd,stroke:#1976d2
    classDef tablet fill:#e8f5e8,stroke:#388e3c
    classDef desktop fill:#fff3e0,stroke:#f57c00
    classDef large fill:#f3e5f5,stroke:#7b1fa2
    classDef layout fill:#fce4ec,stroke:#c2185b
    classDef adaptive fill:#e0f2e1,stroke:#2e7d32
    
    class Mobile mobile
    class Tablet tablet
    class Desktop desktop
    class Large large
    class HamburgerLayout,SidebarLayout layout
    class Navigation,Typography,Spacing adaptive
```

## Performance Optimization Strategies

```mermaid
graph TD
    subgraph "Load Time Optimization"
        LazyLoading["Lazy Loading<br/>🔹 Route-based code splitting<br/>🔹 Component-level imports<br/>🔹 Dynamic imports<br/>🔹 Progressive loading"]
        
        BundleOptimization["Bundle Optimization<br/>🔹 Tree shaking<br/>🔹 Dead code elimination<br/>🔹 Chunk splitting<br/>🔹 Compression"]
        
        AssetOptimization["Asset Optimization<br/>🔹 Image compression<br/>🔹 Font subsetting<br/>🔹 JSON minification<br/>🔹 CSS optimization"]
    end
    
    subgraph "Runtime Performance"
        ChangeDetectionOptimization["Change Detection<br/>🔹 OnPush strategy<br/>🔹 Signal-based reactivity<br/>🔹 Zoneless detection<br/>🔹 Trackby functions"]
        
        MemoryManagement["Memory Management<br/>🔹 Component cleanup<br/>🔹 Subscription management<br/>🔹 Cache eviction<br/>🔹 Object pooling"]
        
        RenderingOptimization["Rendering Optimization<br/>🔹 Virtual scrolling<br/>🔹 CDK virtual-scroll<br/>🔹 Pagination<br/>🔹 Debounced updates"]
    end
    
    subgraph "Caching Strategies"
        ApplicationCache["Application Cache<br/>🔹 Service worker<br/>🔹 HTTP caching<br/>🔹 Browser storage<br/>🔹 CDN integration"]
        
        DataCache["Data Cache<br/>🔹 In-memory cache<br/>🔹 LRU eviction<br/>🔹 TTL expiration<br/>🔹 Invalidation strategies"]
        
        ComponentCache["Component Cache<br/>🔹 Template caching<br/>🔹 Computed memoization<br/>🔹 Pipe memoization<br/>🔹 Result caching"]
    end
    
    subgraph "Network Optimization"
        HTTPOptimization["HTTP Optimization<br/>🔹 HTTP/2 multiplexing<br/>🔹 Request batching<br/>🔹 Response compression<br/>🔹 Keep-alive connections"]
        
        PreloadingStrategies["Preloading Strategies<br/>🔹 Route preloading<br/>🔹 Resource hints<br/>🔹 Predictive prefetching<br/>🔹 Critical resource priority"]
        
        OfflineSupport["Offline Support<br/>🔹 Service worker caching<br/>🔹 Offline fallbacks<br/>🔹 Background sync<br/>🔹 Cache-first strategies"]
    end
    
    subgraph "Monitoring & Metrics"
        PerformanceMetrics["Performance Metrics<br/>🔹 Core Web Vitals<br/>🔹 Custom metrics<br/>🔹 User experience tracking<br/>🔹 Error monitoring"]
        
        BundleAnalysis["Bundle Analysis<br/>🔹 Size analysis<br/>🔹 Dependency tracking<br/>🔹 Duplication detection<br/>🔹 Performance budgets"]
        
        RuntimeProfiling["Runtime Profiling<br/>🔹 Component profiling<br/>🔹 Memory profiling<br/>🔹 Network profiling<br/>🔹 Performance timeline"]
    end
    
    %% Optimization Flow
    LazyLoading --> BundleOptimization
    BundleOptimization --> AssetOptimization
    
    ChangeDetectionOptimization --> MemoryManagement
    MemoryManagement --> RenderingOptimization
    
    ApplicationCache --> DataCache
    DataCache --> ComponentCache
    
    HTTPOptimization --> PreloadingStrategies
    PreloadingStrategies --> OfflineSupport
    
    %% Monitoring Integration
    LazyLoading -.-> PerformanceMetrics
    ChangeDetectionOptimization -.-> PerformanceMetrics
    ApplicationCache -.-> PerformanceMetrics
    HTTPOptimization -.-> PerformanceMetrics
    
    BundleOptimization -.-> BundleAnalysis
    AssetOptimization -.-> BundleAnalysis
    
    MemoryManagement -.-> RuntimeProfiling
    RenderingOptimization -.-> RuntimeProfiling
    
    classDef loadtime fill:#e3f2fd,stroke:#1976d2
    classDef runtime fill:#e8f5e8,stroke:#388e3c
    classDef caching fill:#fff3e0,stroke:#f57c00
    classDef network fill:#f3e5f5,stroke:#7b1fa2
    classDef monitoring fill:#fce4ec,stroke:#c2185b
    
    class LazyLoading,BundleOptimization,AssetOptimization loadtime
    class ChangeDetectionOptimization,MemoryManagement,RenderingOptimization runtime
    class ApplicationCache,DataCache,ComponentCache caching
    class HTTPOptimization,PreloadingStrategies,OfflineSupport network
    class PerformanceMetrics,BundleAnalysis,RuntimeProfiling monitoring
```
