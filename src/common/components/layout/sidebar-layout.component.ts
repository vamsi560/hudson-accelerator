import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent, HeaderAction } from './header.component';
import { FooterComponent, FooterSection } from './footer.component';
import { StepperNavComponent, StepperItem } from './stepper-nav.component';

@Component({
  selector: 'pnc-sidebar-layout',
  standalone: true,
  imports: [CommonModule, HeaderComponent, FooterComponent, StepperNavComponent],
  template: `
    <div class="sidebar-layout">
      <!-- Header -->
      <pnc-header
        [title]="title"
        [homeRoute]="homeRoute"
        [showMenuButton]="false"
        [showUserSection]="showUserSection"
        [userName]="userName"
        [userInitials]="userInitials"
        [actions]="headerActions">
      </pnc-header>

      <!-- Main Container -->
      <div class="sidebar-layout__container">
        <!-- Sidebar -->
        <aside class="sidebar-layout__sidebar" *ngIf="showSidebar">
          <div class="sidebar-layout__sidebar-content">
            <!-- Sidebar Header -->
            <div class="sidebar-layout__sidebar-header" *ngIf="sidebarTitle">
              <h2 class="sidebar-layout__sidebar-title">{{ sidebarTitle }}</h2>
              <p class="sidebar-layout__sidebar-description" *ngIf="sidebarDescription">
                {{ sidebarDescription }}
              </p>
            </div>

            <!-- Stepper Navigation -->
            <div class="sidebar-layout__stepper" *ngIf="stepperItems.length > 0">
              <pnc-stepper-nav
                [steps]="stepperItems"
                [vertical]="true"
                [showDescriptions]="showStepDescriptions">
              </pnc-stepper-nav>
            </div>

            <!-- Additional Sidebar Content -->
            <div class="sidebar-layout__sidebar-extra" *ngIf="showExtraSidebarContent">
              <ng-content select="[slot=sidebar-content]"></ng-content>
            </div>
          </div>
        </aside>

        <!-- Main Content -->
        <main class="sidebar-layout__main">
          <div class="sidebar-layout__content">
            <ng-content></ng-content>
          </div>
        </main>
      </div>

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
  styleUrls: ['./sidebar-layout.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarLayoutComponent {
  // Header configuration
  @Input() title = 'PNC UI Accelerator';
  @Input() homeRoute = '/';
  @Input() showUserSection = true;
  @Input() userName = '';
  @Input() userInitials = 'JD';
  @Input() headerActions: HeaderAction[] = [];

  // Sidebar configuration
  @Input() showSidebar = true;
  @Input() sidebarTitle = '';
  @Input() sidebarDescription = '';
  @Input() sidebarWidth = '320px';
  @Input() stepperItems: StepperItem[] = [];
  @Input() showStepDescriptions = true;
  @Input() showExtraSidebarContent = false;

  // Footer configuration
  @Input() footerBrandTitle = 'PNC';
  @Input() footerBrandDescription = '';
  @Input() footerSections: FooterSection[] = [];
  @Input() copyrightText = `© ${new Date().getFullYear()} PNC. All rights reserved.`;
  @Input() footerVariant: 'light' | 'dark' | 'primary' = 'primary';
}
