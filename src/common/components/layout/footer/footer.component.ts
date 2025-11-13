import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface FooterLink {
  readonly label: string;
  readonly path: string;
  readonly external?: boolean;
}

@Component({
  selector: 'pnc-footer',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./footer.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: 
    <footer class="footer" role="contentinfo">
      <div class="footer__content">
        <p class="footer__copy">{{ copyright() }}</p>
        <ul class="footer__links" *ngIf="links().length > 0">
          <li *ngFor="let link of links(); trackBy: trackByLabel">
            <a
              class="footer__link"
              [href]="link.path"
              [attr.target]="link.external ? '_blank' : null"
              [attr.rel]="link.external ? 'noopener noreferrer' : null"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  ,
})
export class FooterComponent {
  readonly copyright = input<string>(
    :Footer copyright|:©  P&C Accelerator,
  );
  readonly links = input<FooterLink[]>([]);

  trackByLabel(_: number, link: FooterLink): string {
    return link.label;
  }
}
