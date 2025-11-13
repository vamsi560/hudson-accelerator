import { ChangeDetectionStrategy, Component, Input, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TextFieldComponent } from '../../common/components/text-field/text-field.component';
import { ComponentNode } from '../page-schema';
import { PageRendererContextService } from '../page-renderer-context.service';

export interface DynamicTextFieldProps {
  readonly label?: string;
  readonly placeholder?: string;
  readonly hint?: string;
  readonly type?: 'text' | 'email' | 'password' | 'number';
  readonly iconLeft?: string;
  readonly iconRight?: string;
  readonly fullWidth?: boolean;
}

/**
 * Bridge component that instantiates the shared `pnc-text-field` component
 * and wires it to the renderer's reactive form control while running inside
 * Angular's zoneless change detection strategy.
 */
@Component({
  selector: 'pnc-dynamic-text-field',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TextFieldComponent],
  template: `
    <pnc-text-field
      class="dynamic-text-field"
      [label]="props?.label ?? nodeId()"
      [placeholder]="props?.placeholder ?? ''"
      [hint]="props?.hint ?? null"
      [type]="props?.type ?? 'text'"
      [error]="errorMessage()"
      [disabled]="control()?.disabled ?? false"
      [model]="control()?.value ?? ''"
      (modelChange)="onValueChange($event)"
      (blur)="control()?.markAsTouched()"
    ></pnc-text-field>
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
      }

      .dynamic-text-field {
        width: 100%;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicTextFieldComponent implements OnInit {
  /**
   * Raw component definition from the JSON schema.
   * This is used for diagnostics (ids) and wiring bindings.
   */
  @Input({ required: true }) node!: ComponentNode;

  /**
   * Presentation properties grabbed from the JSON config.
   */
  @Input() props: DynamicTextFieldProps | null = null;

  /**
   * Form control resolved from the renderer context.
   */
  readonly control = signal<FormControl | null>(null);

  /**
   * Provide access to the renderer context for binding and validation helpers.
   */
  private readonly context = inject(PageRendererContextService);

  /**
   * Helpful identifier for ARIA and debugging when no explicit label is set.
   */
  readonly nodeId = computed(() => this.node.id ?? 'text-field');

  /**
   * Evaluate the current validation message if the control is invalid.
   */
  readonly errorMessage = computed(() => {
    const control = this.control();
    if (!control || control.valid || !control.touched) {
      return null;
    }
    const errors = control.errors ?? {};
    if (errors['required']) {
      return 'This field is required.';
    }
    if (errors['email']) {
      return 'Enter a valid email address.';
    }
    if (errors['minlength']) {
      return `Minimum length is ${errors['minlength'].requiredLength}.`;
    }
    if (errors['maxlength']) {
      return `Maximum length is ${errors['maxlength'].requiredLength}.`;
    }
    if (errors['min']) {
      return `Minimum value is ${errors['min'].min}.`;
    }
    if (errors['max']) {
      return `Maximum value is ${errors['max'].max}.`;
    }
    if (errors['pattern']) {
      return 'Value does not match the required pattern.';
    }
    if (errors['custom']) {
      return errors['custom'];
    }
    return 'Invalid value.';
  });

  ngOnInit(): void {
    const bindings = this.context.registerBindings(this.node);
    const [firstControl] = Object.values(bindings);
    this.control.set(firstControl ?? null);
  }

  onValueChange(value: unknown): void {
    const control = this.control();
    if (!control) {
      return;
    }
    control.setValue(value ?? '');
    control.markAsDirty();
  }
}

