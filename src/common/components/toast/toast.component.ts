import { ChangeDetectionStrategy, Component, EventEmitter, Output, effect, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ToastVariant = 'info' | 'success' | 'warning' | 'error';

@Component({
  selector: 'pnc-toast',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./toast.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: 
    <div class="toast" *ngIf="visible()" role="status" [attr.data-variant]="variant()">
      <span class="toast__message">{{ message() }}</span>
      <button type="button" class="toast__close" (click)="dismiss()">
        <span class="sr-only">{{ closeLabel }}</span>
        ×
      </button>
    </div>
  ,
})
export class ToastComponent {
  readonly message = input<string>('');
  readonly variant = input<ToastVariant>('info');
  readonly autoHide = input<boolean>(true);
  readonly durationMs = input<number>(3500);
  @Output() readonly closed = new EventEmitter<void>();

  readonly visible = signal(true);
  readonly closeLabel = :Toast close label|:Dismiss notification;

  constructor() {
    effect((onCleanup) => {
      if (!this.autoHide()) {
        return;
      }
      const timer = setTimeout(() => this.dismiss(), this.durationMs());
      onCleanup(() => clearTimeout(timer));
    });
  }

  dismiss(): void {
    if (this.visible()) {
      this.visible.set(false);
      this.closed.emit();
    }
  }
}
