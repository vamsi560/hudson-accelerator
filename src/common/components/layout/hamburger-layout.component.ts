import { ChangeDetectionStrategy, Component, Input, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent, HeaderAction } from './header.component';
import { FooterComponent, FooterSection } from './footer.component';
import { StepperNavComponent, StepperItem } from './stepper-nav.component';

@Component({
  selector: 'pnc-hamburger-layout',
  standalone: true,
  imports: [CommonModule, HeaderComponent, FooterComponent, StepperNavComponent],
  template: `
    <div class="hamburger-layout">
      <!-- Header -->
      <pnc-header
        [title]="title"
        [homeRoute]="homeRoute"
        [showMenuButton]="true"
        [showUserSection]="showUserSection"
        [userName]="userName"
        [userInitials]="userInitials"
        [actions]="headerActions"
        [menuOpen]="menuOpen()"
        (menuToggle)="onMenuToggle($event)">
      </pnc-header>

      <!-- Mobile Navigation Overlay -->
      <div 
        class="hamburger-layout__overlay"
        *ngIf="menuOpen()"
        (click)="closeMenu()"
        aria-hidden="true">
      </div>

      <!-- Slide-out Navigation -->
      <nav 
        class="hamburger-layout__nav"
        [class.hamburger-layout__nav--open]="menuOpen()"
        [attr.aria-hidden]="!menuOpen()">
        
        <div class="hamburger-layout__nav-content">
          <!-- Navigation Header -->
          <div class="hamburger-layout__nav-header">
            <h2 class="hamburger-layout__nav-title">{{ navTitle }}</h2>
            <button 
              type="button"
              class="hamburger-layout__close-button"
              (click)="closeMenu()"
              aria-label="Close navigation menu">
              ✕
            </button>
          </div>

          <!-- Stepper Navigation -->
          <div class="hamburger-layout__stepper" *ngIf="stepperItems.length > 0">
            <pnc-stepper-nav
              [steps]="stepperItems"
              [vertical]="true"
              [showDescriptions]="false"
              (stepClick)="onStepClick($event)">
            </pnc-stepper-nav>
          </div>

          <!-- Additional Navigation Content -->
          <div class="hamburger-layout__nav-extra" *ngIf="showExtraNavContent">
            <ng-content select="[slot=nav-content]"></ng-content>
          </div>
        </div>
      </nav>

      <!-- Main Content Area -->
      <main class="hamburger-layout__main">
        <div class="hamburger-layout__content">
          <ng-content></ng-content>
        </div>
      </main>

      <!-- Footer -->
      <pnc-footer
        [brandTitle]="footerBrandTitle"
        [brandDescription]="footerBrandDescription"
        [sections]="footerSections"
        [copyrightText]="copyrightText"
        [variant]="footerVariant">
      </pnc-footer>
    </div>
  `,
  styleUrls: ['./hamburger-layout.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HamburgerLayoutComponent {
  // Header configuration
  @Input() title = 'PNC UI Accelerator';
  @Input() homeRoute = '/';
  @Input() showUserSection = true;
  @Input() userName = '';
  @Input() userInitials = 'JD';
  @Input() headerActions: HeaderAction[] = [];

  // Navigation configuration
  @Input() navTitle = 'Navigation';
  @Input() stepperItems: StepperItem[] = [];
  @Input() showExtraNavContent = false;

  // Footer configuration
  @Input() footerBrandTitle = 'PNC';
  @Input() footerBrandDescription = '';
  @Input() footerSections: FooterSection[] = [];
  @Input() copyrightText = `© ${new Date().getFullYear()} PNC. All rights reserved.`;
  @Input() footerVariant: 'light' | 'dark' | 'primary' = 'primary';

  // State
  readonly menuOpen = signal(false);

  onMenuToggle(open: boolean): void {
    this.menuOpen.set(open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  onStepClick(event: {step: StepperItem, index: number}): void {
    // Close menu after navigation
    this.closeMenu();
  }
}
