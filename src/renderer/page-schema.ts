/**
 * Layout primitives supported by the renderer.
 * Additional layouts can be appended without changing the data model.
 */
export type LayoutKind = 'row' | 'column' | 'section' | 'card' | 'stack';

/**
 * Leaf component types backed by actual Angular components.
 */
export type ComponentKind =
  | 'heading'
  | 'text'
  | 'link'
  | 'textField'
  | 'textArea'
  | 'dropdown'
  | 'multiSelect'
  | 'checkbox'
  | 'radio'
  | 'button'
  | 'date'
  | 'slider'
  | 'progress'
  | 'chips'
  | 'custom';

export interface VisibilityCondition {
  readonly expression: string;
}

/**
 * Declarative action executed when a component triggers an event (e.g. button click, form submit).
 */
export interface ActionConfig {
  readonly type: 'navigate' | 'emit' | 'submit' | 'custom';
  readonly payload?: Record<string, unknown>;
  readonly route?: string;
  readonly event?: string;
}

/**
 * Validator configuration mapped to Angular validators or custom expressions.
 */
export interface ValidatorConfig {
  readonly type: 'required' | 'min' | 'max' | 'minLength' | 'maxLength' | 'pattern' | 'email' | 'custom';
  readonly value?: number | string;
  readonly message?: string;
  readonly expression?: string;
}

/**
 * Describes how a component binds to the renderer form state.
 */
export interface BindingConfig {
  readonly formControl: string;
  readonly defaultValue?: unknown;
}

/**
 * Shared fields for layout and component nodes.
 */
export interface BaseNode {
  readonly id?: string;
  readonly visibility?: VisibilityCondition;
  readonly bindings?: BindingConfig[];
  readonly validators?: ValidatorConfig[];
  readonly actions?: ActionConfig[];
}

/**
 * Layout nodes arrange child nodes in the rendered hierarchy.
 */
export interface LayoutNode extends BaseNode {
  readonly type: LayoutKind;
  readonly props?: Record<string, unknown>;
  readonly children?: readonly PageNode[];
}

/**
 * Leaf node resolved to a concrete Angular component via the registry.
 */
export interface ComponentNode extends BaseNode {
  readonly type: ComponentKind;
  readonly props?: Record<string, unknown>;
}

export type PageNode = LayoutNode | ComponentNode;

export interface PageMetadata {
  readonly title?: string;
  readonly description?: string;
  readonly author?: string;
  readonly version?: string;
}

export interface PageConfig {
  readonly id: string;
  readonly layout?: LayoutKind;
  readonly metadata?: PageMetadata;
  readonly nodes: readonly PageNode[];
}

