import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface RadioOption<T = unknown> {
  readonly label: string;
  readonly value: T;
  readonly hint?: string;
}

@Component({
  selector: 'pnc-radio-group',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./radio-group.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fieldset class="radio-group">
      <legend class="radio-group__legend" *ngIf="label()">{{ label() }}</legend>
      <label class="radio-group__option" *ngFor="let option of options(); trackBy: trackByValue">
        <input
          type="radio"
          class="radio-group__input"
          [name]="name()"
          [value]="option.value"
          [checked]="value === option.value"
          (change)="onSelect(option.value)"
        />
        <span class="radio-group__label">{{ option.label }}</span>
        <small class="radio-group__hint" *ngIf="option.hint">{{ option.hint }}</small>
      </label>
    </fieldset>
  `,
})
export class RadioGroupComponent<T = unknown> {
  readonly label = input<string | null>(null);
  readonly name = input<string>('radio-group');
  readonly options = input<RadioOption<T>[]>([]);
  @Input() value: T | null = null;
  @Output() readonly valueChange = new EventEmitter<T>();

  onSelect(value: T): void {
    this.value = value;
    this.valueChange.emit(value);
  }

  trackByValue(_: number, option: RadioOption<T>): unknown {
    return option.value;
  }
}
