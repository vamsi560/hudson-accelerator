import { ChangeDetectionStrategy, Component, Input, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'pnc-text-area',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./text-area.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="text-area">
      <span class="text-area__label" *ngIf="label()">{{ label() }}</span>
      <textarea
        class="text-area__input"
        [rows]="rows()"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        (input)="onInput($any($event.target).value)"
      >{{ value() }}</textarea>
      <small class="text-area__hint" *ngIf="hint() && !error()">{{ hint() }}</small>
      <small class="text-area__error" *ngIf="error()">{{ error() }}</small>
    </label>
  `,
})
export class TextAreaComponent {
  readonly label = input<string | null>(null);
  readonly placeholder = input<string | null>(null);
  readonly hint = input<string | null>(null);
  readonly error = input<string | null>(null);
  readonly rows = input<number>(4);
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
