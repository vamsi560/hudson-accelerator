import { ChangeDetectionStrategy, Component, EventEmitter, HostListener, Input, Output, computed, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { createId } from '../util/a11y-ids';

export interface DropdownOption<T = unknown> {
  readonly label: string;
  readonly value: T;
  readonly disabled?: boolean;
}

@Component({
  selector: 'pnc-select-dropdown',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./select-dropdown.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="dropdown" [attr.data-open]="isOpen() ? 'true' : null" (keydown.escape)="close()">
      <button
        type="button"
        class="dropdown__trigger"
        (click)="toggle()"
        [disabled]="disabled()"
        [attr.aria-expanded]="isOpen()"
        aria-haspopup="listbox"
        [attr.aria-controls]="listboxId"
      >
        <span>{{ selectedLabel() }}</span>
        <span class="dropdown__icon" aria-hidden="true">▾</span>
      </button>

      <ul class="dropdown__options" role="listbox" *ngIf="isOpen()" [attr.id]="listboxId">
        <li
          class="dropdown__option"
          *ngFor="let option of options(); trackBy: trackByValue"
          role="option"
          [attr.aria-selected]="isSelected(option)"
          [class.dropdown__option--selected]="isSelected(option)"
          [class.dropdown__option--disabled]="option.disabled"
          (click)="select(option)"
        >
          {{ option.label }}
        </li>
      </ul>
    </div>
  `,
})
export class SelectDropdownComponent<T = unknown> {
  readonly options = input<DropdownOption<T>[]>([]);
  readonly disabled = input<boolean>(false);
  readonly placeholder = input<string>('Select an option');
  private readonly selectedValue = signal<T | null>(null);
  @Input() set value(value: T | null) {
    this.selectedValue.set(value ?? null);
  }
  get value(): T | null {
    return this.selectedValue();
  }
  @Output() readonly valueChange = new EventEmitter<T | null>();

  readonly isOpen = signal(false);

  readonly selectedLabel = computed(() => {
    const selected = this.options().find((option) => this.isSelected(option));
    return selected?.label ?? this.placeholder();
  });

  readonly listboxId = createId('dropdown');

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!(event.target as HTMLElement)?.closest('pnc-select-dropdown')) {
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

  select(option: DropdownOption<T>): void {
    if (option.disabled) {
      return;
    }
    this.selectedValue.set(option.value);
    this.valueChange.emit(option.value);
    this.close();
  }

  isSelected(option: DropdownOption<T>): boolean {
    return option.value === this.selectedValue();
  }

  trackByValue(_: number, option: DropdownOption<T>): unknown {
    return option.value;
  }
}
