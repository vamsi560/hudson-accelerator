import { ChangeDetectionStrategy, Component, Input, effect, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'pnc-text-field',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./text-field.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="text-field">
      <span class="text-field__label" *ngIf="label()">{{ label() }}</span>
      <input
        class="text-field__input"
        [type]="type()"
        [value]="value()"
        [placeholder]="placeholder()"
        [attr.name]="name()"
        [disabled]="disabled()"
        [attr.aria-invalid]="error() ? 'true' : null"
        (input)="onInput($any($event.target).value)"
        (blur)="blur.emit()"
      />
      <small class="text-field__hint" *ngIf="hint() && !error()">{{ hint() }}</small>
      <small class="text-field__error" *ngIf="error()">{{ error() }}</small>
    </label>
  `,
})
export class TextFieldComponent {
  readonly label = input<string | null>(null);
  readonly placeholder = input<string | null>(null);
  readonly hint = input<string | null>(null);
  readonly error = input<string | null>(null);
  readonly name = input<string | null>(null);
  readonly type = input<'text' | 'email' | 'password' | 'number'>('text');
  readonly disabled = input<boolean>(false);
  @Input() model: string = '';
  readonly modelChange = output<string>();
  readonly blur = output<void>();

  readonly value = signal('');

  constructor() {
    effect(() => {
      this.value.set(this.model ?? '');
    });
  }

  onInput(value: string): void {
    this.value.set(value);
    this.model = value;
    this.modelChange.emit(value);
  }
}
