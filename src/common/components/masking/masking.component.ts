import { ChangeDetectionStrategy, Component, Input, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

type MaskChar = 'digit' | 'letter' | 'any';

@Component({
  selector: 'pnc-masked-input',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./masking.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="masked-input">
      <span class="masked-input__label" *ngIf="label()">{{ label() }}</span>
      <input
        class="masked-input__control"
        [placeholder]="placeholder()"
        [value]="displayValue()"
        (input)="onInput($any($event.target).value)"
        [disabled]="disabled()"
      />
      <small class="masked-input__hint" *ngIf="hint()">{{ hint() }}</small>
    </label>
  `,
})
export class MaskedInputComponent {
  readonly label = input<string | null>(null);
  readonly placeholder = input<string | null>(null);
  readonly hint = input<string | null>(null);
  readonly disabled = input<boolean>(false);
  @Input() value: string = '';
  @Input() mask: string = '(###) ###-####';
  readonly valueChange = output<string>();

  readonly rawValue = signal('');
  readonly displayValue = signal('');

  constructor() {
    this.rawValue.set(this.value ?? '');
    this.displayValue.set(this.applyMask(this.value ?? ''));
  }

  onInput(inputValue: string): void {
    const digits = inputValue.replace(/\D+/g, '');
    this.rawValue.set(digits);
    const masked = this.applyMask(digits);
    this.displayValue.set(masked);
    this.valueChange.emit(masked);
  }

  private applyMask(value: string): string {
    if (!this.mask) {
      return value;
    }
    let result = '';
    let valueIndex = 0;
    for (const char of this.mask) {
      if (char === '#') {
        const next = value[valueIndex++];
        if (!next) {
          break;
        }
        result += next;
      } else {
        result += char;
      }
    }
    return result;
  }
}
