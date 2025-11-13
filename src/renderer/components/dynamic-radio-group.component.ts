import { ChangeDetectionStrategy, Component, Input, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { ComponentNode } from '../page-schema';
import { PageRendererContextService } from '../page-renderer-context.service';

export interface DynamicRadioOption<T = unknown> {
  readonly label: string;
  readonly value: T;
  readonly disabled?: boolean;
}

/**
 * Radio group configuration defined in JSON.
 */
export interface DynamicRadioProps<T = unknown> {
  readonly label?: string;
  readonly options?: DynamicRadioOption<T>[];
  readonly inline?: boolean;
}

/**
 * Renders a radio group using Angular Material and wires it to the renderer form control.
 */
@Component({
  selector: 'pnc-dynamic-radio-group',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatRadioModule],
  template: `
    <div class="dynamic-radio-group" [class.dynamic-radio-group--inline]="props?.inline">
      <span class="dynamic-radio-group__label" *ngIf="props?.label">{{ props?.label }}</span>
      <mat-radio-group [value]="control()?.value" (change)="onSelection($event.value)">
        <mat-radio-button
          *ngFor="let option of props?.options ?? []"
          [value]="option.value"
          [disabled]="option.disabled"
        >
          {{ option.label }}
        </mat-radio-button>
      </mat-radio-group>
    </div>
  `,
  styles: [
    `
      .dynamic-radio-group {
        display: flex;
        flex-direction: column;
        gap: var(--pnc-spacing-2);
      }

      .dynamic-radio-group--inline mat-radio-group {
        display: flex;
        flex-wrap: wrap;
        gap: var(--pnc-spacing-3);
      }

      .dynamic-radio-group__label {
        font-weight: var(--pnc-font-weight-semibold);
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicRadioGroupComponent<T = unknown> implements OnInit {
  @Input({ required: true }) node!: ComponentNode;
  @Input() props: DynamicRadioProps<T> | null = null;

  readonly control = signal<FormControl | null>(null);

  private readonly context = inject(PageRendererContextService);

  ngOnInit(): void {
    const bindings = this.context.registerBindings(this.node);
    const [firstControl] = Object.values(bindings);
    this.control.set(firstControl ?? null);
  }

  onSelection(value: T): void {
    const control = this.control();
    if (!control) {
      return;
    }
    control.setValue(value);
    control.markAsDirty();
  }
}

