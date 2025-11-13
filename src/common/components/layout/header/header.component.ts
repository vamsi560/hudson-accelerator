import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface HeaderLink {
  readonly label: string;
  readonly path: string;
  readonly ariaLabel?: string;
}

@Component({
  selector: 'pnc-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  styleUrls: ['./header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: 
    <header class="header" role="banner">
      <a
        class="header__logo"
        [routerLink]="['/']"
        [attr.aria-label]="logoAlt()"
        (click)="closeMenu()"
      >
        <img [src]="logoSrc()" [alt]="logoAlt()" />
      </a>

      <button
        class="header__menu-toggle"
        type="button"
        [attr.aria-expanded]="isMenuOpen()"
        (click)="toggleMenu()"
      >
        <span class="sr-only">
          {{ isMenuOpen() ? Close navigation menu : Open navigation menu }}
        </span>
        <span class="header__menu-icon" aria-hidden="true"></span>
      </button>

      <nav class="header__nav" [class.header__nav--open]="isMenuOpen()" *ngIf="hasLinks()">
        <ul class="header__nav-list">
          <li *ngFor="let link of primaryLinks(); trackBy: trackByPath">
            <a
              [routerLink]="link.path"
              (click)="closeMenu()"
              [attr.aria-label]="link.ariaLabel ?? link.label"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
        <ul class="header__nav-secondary" *ngIf="secondaryLinks().length > 0">
          <li *ngFor="let link of secondaryLinks(); trackBy: trackByPath">
            <a
              [routerLink]="link.path"
              (click)="closeMenu()"
              [attr.aria-label]="link.ariaLabel ?? link.label"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  ,
})
export class HeaderComponent {
  readonly logoSrc = input<string>('assets/img/logo.svg');
  readonly logoAlt = input<string>(:Logo alt text|:P&C Accelerator);
  readonly primaryLinks = input<HeaderLink[]>([]);
  readonly secondaryLinks = input<HeaderLink[]>([]);
  readonly hasLinks = computed(
    () => this.primaryLinks().length > 0 || this.secondaryLinks().length > 0,
  );

  readonly isMenuOpen = signal(false);

  toggleMenu(): void {
    this.isMenuOpen.update((isOpen) => !isOpen);
  }

  closeMenu(): void {
    if (this.isMenuOpen()) {
      this.isMenuOpen.set(false);
    }
  }

  trackByPath(_: number, link: HeaderLink): string {
    return link.path;
  }
}
