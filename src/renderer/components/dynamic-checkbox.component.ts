import { ChangeDetectionStrategy, Component, Input, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { ComponentNode } from '../page-schema';
import { PageRendererContextService } from '../page-renderer-context.service';

/**
 * Checkbox configuration bridging JSON schema to Angular Material checkbox.
 */
export interface DynamicCheckboxProps {
  readonly label?: string;
  readonly indeterminate?: boolean;
}

/**
 * Connects Material checkboxes to the renderer form control.
 */
@Component({
  selector: 'pnc-dynamic-checkbox',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCheckboxModule],
  template: `
      <mat-checkbox
        [checked]="!!control()?.value"
        [indeterminate]="props?.indeterminate ?? false"
        (change)="onToggle($event.checked)"
      >
      {{ props?.label ?? node.id ?? 'Checkbox' }}
    </mat-checkbox>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicCheckboxComponent implements OnInit {
  @Input({ required: true }) node!: ComponentNode;
  @Input() props: DynamicCheckboxProps | null = null;

  readonly control = signal<FormControl | null>(null);

  private readonly context = inject(PageRendererContextService);

  ngOnInit(): void {
    const bindings = this.context.registerBindings(this.node);
    const [firstControl] = Object.values(bindings);
    this.control.set(firstControl ?? null);
  }

  onToggle(value: boolean): void {
    const control = this.control();
    if (!control) {
      return;
    }
    control.setValue(value);
    control.markAsDirty();
  }
}

