import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DynamicTextProps {
  readonly text?: string;
  readonly className?: string;
  readonly hint?: string;
}

@Component({
  selector: 'pnc-dynamic-text',
  standalone: true,
  imports: [CommonModule],
  template: `
    <p [class]="props?.className ?? ''">{{ props?.text }}</p>
    <small *ngIf="props?.hint">{{ props?.hint }}</small>
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
      }

      p {
        margin: 0;
        color: var(--pnc-color-text-muted);
        font-size: var(--pnc-font-size-md);
      }

      small {
        display: block;
        margin-top: var(--pnc-spacing-1);
        color: var(--pnc-color-text-muted);
        font-size: var(--pnc-font-size-sm);
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicTextComponent {
  @Input() props: DynamicTextProps | null = null;
}
