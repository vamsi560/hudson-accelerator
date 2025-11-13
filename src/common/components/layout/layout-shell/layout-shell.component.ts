import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent, HeaderLink } from '../header/header.component';
import { FooterComponent, FooterLink } from '../footer/footer.component';
import { SidebarComponent, SidebarItem } from '../sidebar/sidebar.component';
import { NavbarComponent, NavbarLink } from '../navbar/navbar.component';

export type LayoutVariant = 'sidebar' | 'topnav';

@Component({
  selector: 'pnc-layout-shell',
  standalone: true,
  imports: [CommonModule, HeaderComponent, FooterComponent, SidebarComponent, NavbarComponent],
  styleUrls: ['./layout-shell.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: 
    <div class="layout" [class.layout--topnav]="variant() === 'topnav'">
      <pnc-header [primaryLinks]="headerLinks()" />

      <div class="layout__body">
        <pnc-sidebar *ngIf="variant() === 'sidebar'" [items]="sidebarItems()" />

        <main class="layout__content" role="main">
          <pnc-navbar *ngIf="variant() === 'topnav'" [links]="navbarLinks()" />
          <section class="layout__slot">
            <ng-content />
          </section>
        </main>
      </div>

      <pnc-footer [links]="footerLinks()" />
    </div>
  ,
})
export class LayoutShellComponent {
  readonly variant = input<LayoutVariant>('sidebar');
  readonly headerLinks = input<HeaderLink[]>([]);
  readonly footerLinks = input<FooterLink[]>([]);
  readonly sidebarItems = input<SidebarItem[]>([]);
  readonly navbarLinks = input<NavbarLink[]>([]);
}
