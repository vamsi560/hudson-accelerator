import { ChangeDetectionStrategy, Component, EventEmitter, HostListener, Input, Output, computed, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { createId } from '../util/a11y-ids';

export interface MultiSelectOption<T = unknown> {
  readonly label: string;
  readonly value: T;
  readonly disabled?: boolean;
}

@Component({
  selector: 'pnc-multi-select-dropdown',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./multi-select-dropdown.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="multi-select" [attr.data-open]="isOpen() ? 'true' : null" (keydown.escape)="close()">
      <button
        type="button"
        class="multi-select__trigger"
        (click)="toggle()"
        [disabled]="disabled()"
        [attr.aria-expanded]="isOpen()"
        aria-haspopup="listbox"
        [attr.aria-controls]="listboxId"
      >
        <span>{{ labelSummary() }}</span>
        <span class="multi-select__icon" aria-hidden="true">▾</span>
      </button>

      <ul class="multi-select__options" role="listbox" *ngIf="isOpen()" [attr.id]="listboxId" aria-multiselectable="true">
        <li
          class="multi-select__option"
          *ngFor="let option of options(); trackBy: trackByValue"
          role="option"
          [attr.aria-selected]="isSelected(option)"
          [class.multi-select__option--selected]="isSelected(option)"
          [class.multi-select__option--disabled]="option.disabled"
          (click)="toggleSelection(option)"
        >
          <span class="multi-select__checkbox" aria-hidden="true">
            {{ isSelected(option) ? '✓' : '◻' }}
          </span>
          <span>{{ option.label }}</span>
        </li>
      </ul>
    </div>
  `,
})
export class MultiSelectDropdownComponent<T = unknown> {
  readonly options = input<MultiSelectOption<T>[]>([]);
  readonly disabled = input<boolean>(false);
  readonly placeholder = input<string>('Choose options');
  private _values: readonly T[] = [];
  @Input() set values(values: readonly T[]) {
    this._values = values ?? [];
    this.selectedValues.set(this._values);
  }
  get values(): readonly T[] {
    return this._values;
  }
  @Output() readonly valuesChange = new EventEmitter<readonly T[]>();

  readonly isOpen = signal(false);
  readonly selectedValues = signal<readonly T[]>([]);

  readonly labelSummary = computed(() => {
    const selectedOptions = this.options().filter((option) => this.isSelected(option));
    if (selectedOptions.length === 0) {
      return this.placeholder();
    }
    if (selectedOptions.length <= 2) {
      return selectedOptions.map((o) => o.label).join(', ');
    }
    return `${selectedOptions.length} selected`;
  });

  readonly listboxId = createId('multi-select');

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!(event.target as HTMLElement)?.closest('pnc-multi-select-dropdown')) {
      this.close();
    }
  }

  toggle(): void {
    if (this.disabled()) {
      return;
    }
    this.isOpen.update((open) => !open);
  }

  close(): void {
    if (this.isOpen()) {
      this.isOpen.set(false);
    }
  }

  toggleSelection(option: MultiSelectOption<T>): void {
    if (option.disabled) {
      return;
    }
    const current = new Set(this.selectedValues());
    if (current.has(option.value)) {
      current.delete(option.value);
    } else {
      current.add(option.value);
    }
    const updated = Array.from(current);
    this.selectedValues.set(updated);
    this._values = updated;
    this.valuesChange.emit(updated);
  }

  isSelected(option: MultiSelectOption<T>): boolean {
    return this.selectedValues().includes(option.value);
  }

  trackByValue(_: number, option: MultiSelectOption<T>): unknown {
    return option.value;
  }
}
