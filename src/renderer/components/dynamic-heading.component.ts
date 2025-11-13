import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DynamicHeadingProps {
  readonly text?: string;
  readonly level?: number;
  readonly align?: 'start' | 'center' | 'end';
  readonly className?: string;
}

@Component({
  selector: 'pnc-dynamic-heading',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ng-container [ngSwitch]="headingLevel">
      <h1 *ngSwitchCase="1" [class]="props?.className ?? ''" [style.text-align]="textAlign">
        {{ props?.text }}
      </h1>
      <h2 *ngSwitchCase="2" [class]="props?.className ?? ''" [style.text-align]="textAlign">
        {{ props?.text }}
      </h2>
      <h3 *ngSwitchCase="3" [class]="props?.className ?? ''" [style.text-align]="textAlign">
        {{ props?.text }}
      </h3>
      <h4 *ngSwitchCase="4" [class]="props?.className ?? ''" [style.text-align]="textAlign">
        {{ props?.text }}
      </h4>
      <h5 *ngSwitchCase="5" [class]="props?.className ?? ''" [style.text-align]="textAlign">
        {{ props?.text }}
      </h5>
      <h6 *ngSwitchDefault [class]="props?.className ?? ''" [style.text-align]="textAlign">
        {{ props?.text }}
      </h6>
    </ng-container>
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
      }

      h1,
      h2,
      h3,
      h4,
      h5,
      h6 {
        margin: 0;
        color: var(--pnc-color-text);
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicHeadingComponent {
  @Input() props: DynamicHeadingProps | null = null;

  get headingLevel(): number {
    const level = this.props?.level ?? 2;
    if (level < 1) {
      return 1;
    }
    if (level > 6) {
      return 6;
    }
    return Math.floor(level);
  }

  get textAlign(): 'start' | 'center' | 'end' {
    return this.props?.align ?? 'start';
  }
}
