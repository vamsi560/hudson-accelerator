import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, computed, effect, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface SuggestionOption {
  readonly value: string;
  readonly label: string;
}

@Component({
  selector: 'pnc-auto-fill-suggestions',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./auto-fill-suggestions.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="auto-fill" (keydown.escape)="close()">
      <label class="auto-fill__label">
        <span class="sr-only">{{ label() }}</span>
        <input
          class="auto-fill__input"
          type="text"
          [placeholder]="placeholder()"
          [attr.aria-expanded]="listVisible()"
          [attr.aria-owns]="listId"
          [value]="query()"
          (input)="onInput($any($event.target).value)"
          (focus)="open()"
          (blur)="onBlur()"
        />
      </label>
      <ul class="auto-fill__list" *ngIf="listVisible()" [attr.id]="listId" role="listbox">
        <li
          class="auto-fill__item"
          *ngFor="let option of filtered(); trackBy: trackByValue"
          role="option"
          (mousedown)="select(option)"
        >
          {{ option.label }}
        </li>
      </ul>
    </div>
  `,
})
export class AutoFillSuggestionsComponent {
  readonly options = input<SuggestionOption[]>([]);
  readonly placeholder = input<string>($localize`:Suggestion placeholder|:Start typing`);
  readonly label = input<string>($localize`:Suggestion label|:Auto complete`);
  @Input() value: string = '';
  @Output() readonly valueChange = new EventEmitter<string>();

  readonly query = signal('');
  readonly openState = signal(false);
  readonly listId = `auto-fill-${Math.random().toString(36).slice(2, 9)}`;

  readonly filtered = computed(() => {
    const q = this.query().toLowerCase();
    if (!q) {
      return this.options().slice(0, 5);
    }
    return this.options().filter((opt) => opt.label.toLowerCase().includes(q)).slice(0, 8);
  });

  readonly listVisible = computed(() => this.openState() && this.filtered().length > 0);

  constructor() {
    effect(() => {
      this.query.set(this.value ?? '');
    });
  }

  onInput(value: string): void {
    this.query.set(value);
    this.valueChange.emit(value);
    this.open();
  }

  select(option: SuggestionOption): void {
    this.query.set(option.value);
    this.valueChange.emit(option.value);
    this.close();
  }

  open(): void {
    this.openState.set(true);
  }

  close(): void {
    this.openState.set(false);
  }

  onBlur(): void {
    setTimeout(() => this.close(), 100);
  }

  trackByValue(_: number, option: SuggestionOption): string {
    return option.value;
  }
}
