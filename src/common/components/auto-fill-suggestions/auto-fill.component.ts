import { ChangeDetectionStrategy, Component, EventEmitter, HostListener, Input, Output, computed, effect, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface AutoFillOption {
  readonly label: string;
  readonly value: string;
}

@Component({
  selector: 'pnc-auto-fill',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./auto-fill.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: 
    <div class="auto-fill" (keydown.escape)="close()">
      <label class="auto-fill__label">
        <span class="sr-only">{{ label() }}</span>
        <input
          class="auto-fill__input"
          type="text"
          [placeholder]="placeholder()"
          [value]="query()"
          (input)="handleInput((.target).value)"
          (focus)="open()"
        />
      </label>
      <ul class="auto-fill__list" *ngIf="isOpen() && filteredOptions().length > 0" role="listbox">
        <li
          class="auto-fill__option"
          *ngFor="let option of filteredOptions(); trackBy: trackByValue; let index = index"
          role="option"
          [attr.data-active]="index === activeIndex()"
          (click)="select(option)"
        >
          {{ option.label }}
        </li>
      </ul>
    </div>
  ,
})
export class AutoFillComponent {
  readonly label = input<string>(:Auto fill label|:Auto complete);
  readonly placeholder = input<string>(:Auto fill placeholder|:Type to search);
  readonly options = input<AutoFillOption[]>([]);
  readonly debounceMs = input<number>(150);
  @Input() value: string = '';
  @Output() readonly valueChange = new EventEmitter<string>();
  @Output() readonly optionSelected = new EventEmitter<AutoFillOption>();

  readonly query = signal('');
  readonly isOpen = signal(false);
  readonly activeIndex = signal(0);

  readonly filteredOptions = computed(() => {
    const term = this.query().toLowerCase();
    return this.options().filter((option) => option.label.toLowerCase().includes(term));
  });

  constructor() {
    effect(() => {
      this.query.set(this.value ?? '');
    });
  }

  @HostListener('document:click', [''])
  handleExternalClick(event: MouseEvent): void {
    if (!(event.target as HTMLElement)?.closest('pnc-auto-fill')) {
      this.close();
    }
  }

  handleInput(value: string): void {
    this.query.set(value);
    this.open();
    this.valueChange.emit(value);
  }

  open(): void {
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }

  select(option: AutoFillOption): void {
    this.query.set(option.label);
    this.valueChange.emit(option.value);
    this.optionSelected.emit(option);
    this.close();
  }

  trackByValue(_: number, option: AutoFillOption): string {
    return option.value;
  }
}
