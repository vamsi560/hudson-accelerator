import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ButtonVariant = 'primary' | 'secondary' | 'icon' | 'text';
export type ButtonState = 'default' | 'loading' | 'disabled';

@Component({
  selector: 'pnc-button',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./button.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      class="button"
      [attr.data-variant]="variant()"
      [attr.data-state]="state()"
      [disabled]="disabled() || state() === 'loading'"
      (click)="handleClick($event)"
    >
      <span class="button__spinner" *ngIf="state() === 'loading'" aria-hidden="true"></span>
      <ng-content />
    </button>
  `,
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly disabled = input<boolean>(false);
  readonly state = input<ButtonState>('default');
  @Output() readonly pressed = new EventEmitter<Event>();

  handleClick(event: Event): void {
    if (this.disabled() || this.state() === 'loading') {
      event.preventDefault();
      return;
    }
    this.pressed.emit(event);
  }
}
