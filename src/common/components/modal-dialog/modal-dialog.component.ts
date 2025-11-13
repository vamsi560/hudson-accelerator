import { ChangeDetectionStrategy, Component, EventEmitter, Output, effect, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'pnc-modal-dialog',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./modal-dialog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: 
    <div class="modal" *ngIf="visible()" role="dialog" aria-modal="true" [attr.aria-labelledby]="titleId" [attr.aria-describedby]="bodyId">
      <div class="modal__backdrop" (click)="backdropClose() ? close() : null"></div>
      <div class="modal__panel" role="document">
        <header class="modal__header" *ngIf="title()">
          <h2 [attr.id]="titleId">{{ title() }}</h2>
          <button type="button" class="modal__close" (click)="close()">
            <span class="sr-only">{{ closeLabel }}</span>
            ×
          </button>
        </header>
        <section class="modal__body" [attr.id]="bodyId">
          <ng-content></ng-content>
        </section>
        <footer class="modal__footer" *ngIf="hasFooter()">
          <ng-content select="[modal-actions]"></ng-content>
        </footer>
      </div>
    </div>
  ,
})
export class ModalDialogComponent {
  readonly title = input<string | null>(null);
  readonly hasFooter = input<boolean>(true);
  readonly backdropClose = input<boolean>(true);
  readonly open = input<boolean>(false);
  @Output() readonly openChange = new EventEmitter<boolean>();

  readonly visible = signal(false);
  readonly titleId = modal-title-;
  readonly bodyId = modal-body-;
  readonly closeLabel = :Modal close label|:Close dialog;

  constructor() {
    effect(() => {
      this.visible.set(this.open());
    });
  }

  close(): void {
    if (this.visible()) {
      this.visible.set(false);
      this.openChange.emit(false);
    }
  }
}
