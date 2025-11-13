import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface CheckboxOption<T = unknown> {
  readonly label: string;
  readonly value: T;
  readonly hint?: string;
}

@Component({
  selector: 'pnc-checkbox-group',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./checkbox-group.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fieldset class="checkbox-group">
      <legend class="checkbox-group__legend" *ngIf="label()">{{ label() }}</legend>
      <label class="checkbox-group__option" *ngFor="let option of options(); trackBy: trackByValue">
        <input
          type="checkbox"
          class="checkbox-group__input"
          [checked]="selected().includes(option.value)"
          (change)="toggle(option.value)"
        />
        <span class="checkbox-group__label">{{ option.label }}</span>
        <small class="checkbox-group__hint" *ngIf="option.hint">{{ option.hint }}</small>
      </label>
    </fieldset>
  `,
})
export class CheckboxGroupComponent<T = unknown> {
  readonly label = input<string | null>(null);
  readonly options = input<CheckboxOption<T>[]>([]);
  @Input() values: readonly T[] = [];
  @Output() readonly valuesChange = new EventEmitter<readonly T[]>();

  readonly selected = signal<readonly T[]>([]);

  constructor() {
    this.selected.set(this.values ?? []);
  }

  toggle(value: T): void {
    const set = new Set(this.selected());
    if (set.has(value)) {
      set.delete(value);
    } else {
      set.add(value);
    }
    const next = Array.from(set);
    this.selected.set(next);
    this.valuesChange.emit(next);
  }

  trackByValue(_: number, option: CheckboxOption<T>): unknown {
    return option.value;
  }
}
