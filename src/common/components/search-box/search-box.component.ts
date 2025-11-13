import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, computed, effect, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'pnc-search-box',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./search-box.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: 
    <form class="search-box" role="search" (submit)="onSubmit()">
      <label class="search-box__label">
        <span class="sr-only">{{ label() }}</span>
        <input
          type="search"
          class="search-box__input"
          [placeholder]="placeholder()"
          [attr.aria-label]="label()"
          [value]="query()"
          [disabled]="disabled()"
          (input)="updateQuery((.target).value)"
        />
      </label>
      <button class="search-box__button" type="submit" [disabled]="disabled()">
        {{ buttonLabel() }}
      </button>
    </form>
  ,
})
export class SearchBoxComponent {
  readonly placeholder = input<string>(:Search placeholder|:Search);
  readonly label = input<string>(:Search aria label|:Search);
  readonly buttonLabel = input<string>(:Search button label|:Go);
  readonly disabled = input<boolean>(false);
  @Input() value: string = '';
  @Output() readonly valueChange = new EventEmitter<string>();
  @Output() readonly search = new EventEmitter<string>();

  readonly query = signal('');

  constructor() {
    effect(() => {
      this.query.set(this.value ?? '');
    });
  }

  updateQuery(value: string): void {
    this.query.set(value);
    this.valueChange.emit(value);
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.search.emit(this.query());
  }
}
