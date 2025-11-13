import { ChangeDetectionStrategy, Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export interface HeaderAction {
  id: string;
  label: string;
  icon?: string;
  route?: string;
  action?: () => void;
}

@Component({
  selector: 'pnc-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="header">
      <div class="header__container">
        <!-- Logo/Brand Section -->
        <div class="header__brand">
          <button 
            *ngIf="showMenuButton"
            class="header__menu-button"
            type="button"
            (click)="onMenuToggle()"
            [attr.aria-expanded]="menuOpen"
            aria-label="Toggle navigation menu">
            <span class="header__menu-icon" [class.header__menu-icon--open]="menuOpen">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
          
          <a [routerLink]="homeRoute" class="header__logo">
            <span class="header__logo-text">{{ title }}</span>
          </a>
        </div>

        <!-- User Section -->
        <div class="header__user" *ngIf="showUserSection">
          <div class="header__user-info" *ngIf="userName">
            <span class="header__user-name">{{ userName }}</span>
          </div>
          
          <div class="header__user-avatar">
            {{ userInitials }}
          </div>
          
          <button 
            *ngIf="actions.length > 0"
            class="header__user-menu"
            type="button"
            (click)="toggleUserMenu()"
            [attr.aria-expanded]="userMenuOpen()"
            aria-label="User menu">
            <span class="header__chevron" [class.header__chevron--up]="userMenuOpen()">
              ▼
            </span>
          </button>
          
          <!-- User Actions Dropdown -->
          <div class="header__dropdown" *ngIf="userMenuOpen() && actions.length > 0">
            <div class="header__dropdown-content">
              <ng-container *ngFor="let action of actions">
                <a 
                  *ngIf="action.route"
                  [routerLink]="action.route"
                  class="header__dropdown-item"
                  (click)="closeUserMenu()">
                  <span *ngIf="action.icon" class="header__dropdown-icon">{{ action.icon }}</span>
                  {{ action.label }}
                </a>
                <button 
                  *ngIf="!action.route"
                  type="button"
                  class="header__dropdown-item header__dropdown-item--button"
                  (click)="executeAction(action)">
                  <span *ngIf="action.icon" class="header__dropdown-icon">{{ action.icon }}</span>
                  {{ action.label }}
                </button>
              </ng-container>
            </div>
          </div>
        </div>
      </div>
    </header>
  `,
  styleUrls: ['./header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  @Input() title = 'PNC UI Accelerator';
  @Input() homeRoute = '/';
  @Input() showMenuButton = false;
  @Input() showUserSection = true;
  @Input() userName = '';
  @Input() userInitials = 'JD';
  @Input() actions: HeaderAction[] = [];
  @Input() menuOpen = false;

  @Output() menuToggle = new EventEmitter<boolean>();

  readonly userMenuOpen = signal(false);

  onMenuToggle(): void {
    this.menuToggle.emit(!this.menuOpen);
  }

  toggleUserMenu(): void {
    this.userMenuOpen.update(open => !open);
  }

  closeUserMenu(): void {
    this.userMenuOpen.set(false);
  }

  executeAction(action: HeaderAction): void {
    action.action?.();
    this.closeUserMenu();
  }
}
