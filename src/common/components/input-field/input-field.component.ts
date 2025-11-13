import { ChangeDetectionStrategy, Component, Input, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'pnc-input-field',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./input-field.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="input-field">
      <span class="input-field__label" *ngIf="label()">{{ label() }}</span>
      <input
        class="input-field__input"
        [type]="type()"
        [value]="value()"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        (input)="onInput($any($event.target).value)"
      />
      <small class="input-field__hint" *ngIf="hint() && !error()">{{ hint() }}</small>
      <small class="input-field__error" *ngIf="error()">{{ error() }}</small>
    </label>
  `,
})
export class InputFieldComponent {
  readonly label = input<string | null>(null);
  readonly placeholder = input<string | null>(null);
  readonly hint = input<string | null>(null);
  readonly error = input<string | null>(null);
  readonly type = input<'text' | 'number' | 'password'>('text');
  readonly disabled = input<boolean>(false);
  @Input() model: string = '';
  readonly modelChange = output<string>();

  readonly value = signal('');

  constructor() {
    this.value.set(this.model ?? '');
  }

  onInput(value: string): void {
    this.value.set(value);
    this.model = value;
    this.modelChange.emit(value);
  }
}
