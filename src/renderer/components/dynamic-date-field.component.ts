import { ChangeDetectionStrategy, Component, Input, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { provideNativeDateAdapter } from '@angular/material/core';
import { ComponentNode } from '../page-schema';
import { PageRendererContextService } from '../page-renderer-context.service';

/**
 * Date field configuration mapped from JSON definitions.
 */
export interface DynamicDateFieldProps {
  readonly label?: string;
  readonly placeholder?: string;
  readonly minDate?: string;
  readonly maxDate?: string;
}

/**
 * Wraps an Angular Material datepicker and binds it to the renderer form.
 */
@Component({
  selector: 'pnc-dynamic-date-field',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatDatepickerModule],
  template: `
    <mat-form-field appearance="outline" class="dynamic-date-field">
      <mat-label>{{ props?.label ?? node.id ?? 'Select date' }}</mat-label>
      <input matInput [matDatepicker]="picker" [placeholder]="props?.placeholder ?? 'Select date'" [min]="minDate()" [max]="maxDate()" [value]="control()?.value ?? null" (dateChange)="onDateChange($event.value)" />
      <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>
      <mat-datepicker #picker></mat-datepicker>
    </mat-form-field>
  `,
  styles: [
    `
      .dynamic-date-field {
        width: 100%;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicDateFieldComponent implements OnInit {
  @Input({ required: true }) node!: ComponentNode;
  @Input() props: DynamicDateFieldProps | null = null;

  readonly control = signal<FormControl | null>(null);

  private readonly context = inject(PageRendererContextService);

  readonly minDate = computed(() => (this.props?.minDate ? new Date(this.props.minDate) : null));
  readonly maxDate = computed(() => (this.props?.maxDate ? new Date(this.props.maxDate) : null));

  ngOnInit(): void {
    const bindings = this.context.registerBindings(this.node);
    const [firstControl] = Object.values(bindings);
    this.control.set(firstControl ?? null);
  }

  onDateChange(value: Date | null): void {
    const control = this.control();
    if (!control) {
      return;
    }
    control.setValue(value);
    control.markAsDirty();
  }
}

