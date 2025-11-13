import { InjectionToken, Type } from '@angular/core';
import { ComponentKind } from './page-schema';
import { DynamicButtonComponent } from './components/dynamic-button.component';
import { DynamicTextFieldComponent } from './components/dynamic-text-field.component';
import { DynamicSelectComponent } from './components/dynamic-select.component';
import { DynamicCheckboxComponent } from './components/dynamic-checkbox.component';
import { DynamicRadioGroupComponent } from './components/dynamic-radio-group.component';
import { DynamicDateFieldComponent } from './components/dynamic-date-field.component';
import { DynamicTextAreaComponent } from './components/dynamic-text-area.component';
import { DynamicHeadingComponent } from './components/dynamic-heading.component';
import { DynamicTextComponent } from './components/dynamic-text.component';
import { DynamicLinkComponent } from './components/dynamic-link.component';

/**
 * Dependency-injectable registry that maps JSON `component.type` values to the concrete
 * Angular standalone components used at runtime. Consumers can provide their own token
 * to augment or override the defaults.
 */
export const PNC_COMPONENT_REGISTRY = new InjectionToken<Record<ComponentKind, Type<unknown>>>(
  'PNC_COMPONENT_REGISTRY',
  {
    factory: () => DEFAULT_COMPONENT_REGISTRY,
  }
);

export const DEFAULT_COMPONENT_REGISTRY: Record<ComponentKind, Type<unknown>> = {
  heading: DynamicHeadingComponent,
  text: DynamicTextComponent,
  link: DynamicLinkComponent,
  textField: DynamicTextFieldComponent,
  textArea: DynamicTextAreaComponent,
  dropdown: DynamicSelectComponent,
  multiSelect: DynamicSelectComponent,
  checkbox: DynamicCheckboxComponent,
  radio: DynamicRadioGroupComponent,
  button: DynamicButtonComponent,
  date: DynamicDateFieldComponent,
  slider: DynamicTextFieldComponent,
  progress: DynamicTextFieldComponent,
  chips: DynamicTextFieldComponent,
  custom: DynamicTextFieldComponent,
};

