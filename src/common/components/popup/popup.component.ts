import { ChangeDetectionStrategy, Component, EventEmitter, HostListener, Input, Output, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'pnc-popup',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./popup.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="popup" *ngIf="visible()" role="dialog" [attr.aria-label]="ariaLabel()">
      <div class="popup__content">
        <button type="button" class="popup__close" (click)="close()">
          <span class="sr-only">{{ closeLabel }}</span>
          ×
        </button>
        <ng-content />
      </div>
    </div>
  `,
})
export class PopupComponent {
  readonly ariaLabel = input<string>($localize`:Popup aria label|:Dialog`);
  @Input() set open(value: boolean) {
    this.visible.set(value);
  }
  @Output() readonly openChange = new EventEmitter<boolean>();

  readonly visible = signal(false);
  readonly closeLabel = $localize`:Popup close label|:Close dialog`;

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }

  close(): void {
    if (this.visible()) {
      this.visible.set(false);
      this.openChange.emit(false);
    }
  }
}
