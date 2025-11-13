import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export interface FooterSection {
  title: string;
  items: FooterItem[];
}

export interface FooterItem {
  label?: string;
  value?: string;
  link?: string;
  email?: string;
  phone?: string;
}

@Component({
  selector: 'pnc-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <footer class="footer">
      <div class="footer__container">
        <div class="footer__content">
          <!-- Brand Section -->
          <div class="footer__brand">
            <h3 class="footer__brand-title">{{ brandTitle }}</h3>
            <p class="footer__brand-description" *ngIf="brandDescription">
              {{ brandDescription }}
            </p>
          </div>

          <!-- Content Sections -->
          <div class="footer__sections">
            <div class="footer__section" *ngFor="let section of sections">
              <h4 class="footer__section-title">{{ section.title }}</h4>
              <ul class="footer__section-list">
                <li class="footer__section-item" *ngFor="let item of section.items">
                  <!-- Link -->
                  <a 
                    *ngIf="item.link" 
                    [routerLink]="item.link" 
                    class="footer__section-link">
                    {{ item.label }}
                  </a>
                  
                  <!-- Email -->
                  <a 
                    *ngIf="item.email" 
                    [href]="'mailto:' + item.email" 
                    class="footer__section-link">
                    {{ item.label || item.email }}
                  </a>
                  
                  <!-- Phone -->
                  <a 
                    *ngIf="item.phone" 
                    [href]="'tel:' + item.phone" 
                    class="footer__section-link">
                    {{ item.label || item.phone }}
                  </a>
                  
                  <!-- Plain text -->
                  <span 
                    *ngIf="!item.link && !item.email && !item.phone" 
                    class="footer__section-text">
                    <strong *ngIf="item.label && item.value">{{ item.label }}:</strong> 
                    {{ item.value || item.label }}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Copyright -->
        <div class="footer__bottom" *ngIf="copyrightText">
          <p class="footer__copyright">{{ copyrightText }}</p>
        </div>
      </div>
    </footer>
  `,
  styleUrls: ['./footer.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  @Input() brandTitle = 'PNC';
  @Input() brandDescription = '';
  @Input() sections: FooterSection[] = [];
  @Input() copyrightText = '';
  @Input() variant: 'light' | 'dark' | 'primary' = 'primary';
}
