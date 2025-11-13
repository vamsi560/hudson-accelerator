import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DynamicLinkProps {
  readonly label?: string;
  readonly href?: string;
  readonly target?: '_self' | '_blank' | '_parent' | '_top';
  readonly rel?: string;
  readonly className?: string;
}

@Component({
  selector: 'pnc-dynamic-link',
  standalone: true,
  imports: [CommonModule],
  template: `
    <a
      [href]="props?.href ?? '#'"
      [attr.target]="props?.target ?? '_self'"
      [attr.rel]="props?.rel ?? inferRel"
      [class]="props?.className ?? ''"
    >
      {{ props?.label ?? props?.href }}
    </a>
  `,
  styles: [
    `
      :host {
        display: inline-block;
      }

      a {
        color: var(--pnc-color-primary-500);
        text-decoration: none;
        font-weight: var(--pnc-font-weight-medium);
      }

      a:hover,
      a:focus-visible {
        text-decoration: underline;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicLinkComponent {
  @Input() props: DynamicLinkProps | null = null;

  get inferRel(): string | null {
    return this.props?.target === '_blank' ? 'noopener noreferrer' : null;
  }
}
