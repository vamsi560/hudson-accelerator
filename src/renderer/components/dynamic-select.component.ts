import { ChangeDetectionStrategy, Component, Input, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SelectDropdownComponent, DropdownOption } from '../../common/components/select-dropdown/select-dropdown.component';
import { MultiSelectDropdownComponent } from '../../common/components/multi-select-dropdown/multi-select-dropdown.component';
import { ComponentNode } from '../page-schema';
import { PageRendererContextService } from '../page-renderer-context.service';

/**
 * Presentation properties for dropdown & multiselect fields originating from the JSON schema.
 */
export interface DynamicSelectProps<T = unknown> {
  readonly label?: string;
  readonly placeholder?: string;
  readonly options?: DropdownOption<T>[];
  readonly multi?: boolean;
  readonly fullWidth?: boolean;
}

/**
 * Wraps the shared select components and binds them to the renderer form control.
 * The same component renders single- and multi-select controls depending on the JSON config.
 */
@Component({
  selector: 'pnc-dynamic-select',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SelectDropdownComponent, MultiSelectDropdownComponent],
  template: `
    <ng-container *ngIf="props?.multi; else singleSelect">
      <pnc-multi-select-dropdown
        class="dynamic-select"
        [placeholder]="props?.placeholder ?? 'Select options'"
        [options]="props?.options ?? []"
        [values]="control()?.value ?? []"
        (valuesChange)="onMultiChange($event)"
      ></pnc-multi-select-dropdown>
    </ng-container>

    <ng-template #singleSelect>
      <pnc-select-dropdown
        class="dynamic-select"
        [placeholder]="props?.placeholder ?? 'Select option'"
        [options]="props?.options ?? []"
        [value]="control()?.value ?? null"
        (valueChange)="onSingleChange($event)"
      ></pnc-select-dropdown>
    </ng-template>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      .dynamic-select {
        width: 100%;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicSelectComponent<T = unknown> implements OnInit {
  @Input({ required: true }) node!: ComponentNode;
  @Input() props: DynamicSelectProps<T> | null = null;

  readonly control = signal<FormControl | null>(null);

  private readonly context = inject(PageRendererContextService);

  ngOnInit(): void {
    const bindings = this.context.registerBindings(this.node);
    const [firstControl] = Object.values(bindings);
    this.control.set(firstControl ?? null);
  }

  onSingleChange(value: T | null): void {
    const control = this.control();
    if (!control) {
      return;
    }
    control.setValue(value);
    control.markAsDirty();
  }

  onMultiChange(values: readonly T[]): void {
    const control = this.control();
    if (!control) {
      return;
    }
    control.setValue([...values]);
    control.markAsDirty();
  }
}

