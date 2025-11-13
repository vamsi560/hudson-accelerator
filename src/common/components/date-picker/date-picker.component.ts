import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, computed, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'pnc-date-picker',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./date-picker.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="date-picker">
      <span class="date-picker__label" *ngIf="label()">{{ label() }}</span>
      <input
        class="date-picker__input"
        type="date"
        [attr.name]="name()"
        [attr.min]="min() ?? undefined"
        [attr.max]="max() ?? undefined"
        [value]="currentValue() ?? ''"
        [disabled]="disabled()"
        (input)="onInput($event)"
      />
      <small class="date-picker__hint" *ngIf="hint()">{{ hint() }}</small>
      <small class="date-picker__error" *ngIf="error()">{{ error() }}</small>
    </label>
  `,
})
export class DatePickerComponent {
  readonly label = input<string | null>(null);
  readonly name = input<string | null>(null);
  readonly hint = input<string | null>(null);
  readonly error = input<string | null>(null);
  readonly min = input<string | null>(null);
  readonly max = input<string | null>(null);
  readonly disabled = input<boolean>(false);

  private readonly valueSignal = signal<string | null>(null);

  @Input() set value(value: string | null) {
    this.valueSignal.set(value ?? null);
  }
  get value(): string | null {
    return this.valueSignal();
  }

  @Output() readonly valueChange = new EventEmitter<string | null>();

  readonly currentValue = computed(() => this.valueSignal());

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    const nextValue = target?.value ?? null;
    this.valueSignal.set(nextValue);
    this.valueChange.emit(nextValue);
  }
}
