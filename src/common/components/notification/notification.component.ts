import { ChangeDetectionStrategy, Component, effect, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export type NotificationVariant = 'info' | 'success' | 'warning' | 'error';

@Component({
  selector: 'pnc-notification',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./notification.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: 
    <section
      class="notification"
      role="status"
      [attr.aria-live]="variant() === 'error' ? 'assertive' : 'polite'"
      [attr.data-variant]="variant()"
    >
      <div class="notification__content">
        <strong class="notification__title" *ngIf="title()">{{ title() }}</strong>
        <p class="notification__message">{{ message() }}</p>
      </div>
      <button type="button" class="notification__close" *ngIf="dismissible()" (click)="hide()">
        <span class="sr-only">{{ closeLabel }}</span>
        ×
      </button>
    </section>
  ,
})
export class NotificationComponent {
  readonly title = input<string | null>(null);
  readonly message = input.required<string>();
  readonly variant = input<NotificationVariant>('info');
  readonly dismissible = input<boolean>(true);
  readonly durationMs = input<number | null>(null);

  readonly visible = signal(true);
  readonly closeLabel = :Notification close label|:Dismiss notification;

  constructor() {
    effect(() => {
      const duration = this.durationMs();
      if (duration && duration > 0) {
        const timer = setTimeout(() => this.hide(), duration);
        return () => clearTimeout(timer);
      }
      return;
    });
  }

  hide(): void {
    this.visible.set(false);
  }
}
