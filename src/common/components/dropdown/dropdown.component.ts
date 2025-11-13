import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface BasicDropdownOption<T = unknown> {
  readonly label: string;
  readonly value: T;
}

@Component({
  selector: 'pnc-dropdown',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./dropdown.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="dropdown-basic">
      <span class="dropdown-basic__label" *ngIf="label()">{{ label() }}</span>
      <select
        class="dropdown-basic__select"
        [disabled]="disabled()"
        [value]="value"
        (change)="onChange($any($event.target).value)"
      >
        <option value="" disabled selected *ngIf="placeholder()">{{ placeholder() }}</option>
        <option *ngFor="let option of options(); trackBy: trackByValue" [value]="option.value">
          {{ option.label }}
        </option>
      </select>
    </label>
  `,
})
export class DropdownComponent<T = unknown> {
  readonly label = input<string | null>(null);
  readonly placeholder = input<string | null>(null);
  readonly disabled = input<boolean>(false);
  readonly options = input<BasicDropdownOption<T>[]>([]);
  @Input() value: T | '' = '';
  @Output() readonly valueChange = new EventEmitter<T | ''>();

  onChange(value: T | ''): void {
    this.value = value;
    this.valueChange.emit(value);
  }

  trackByValue(_: number, option: BasicDropdownOption<T>): unknown {
    return option.value;
  }
}
