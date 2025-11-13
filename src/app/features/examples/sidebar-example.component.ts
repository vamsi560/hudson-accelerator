import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarLayoutComponent, StepperItem, FooterSection, HeaderAction } from '../../../common/components/layout';

@Component({
  selector: 'app-sidebar-example',
  standalone: true,
  imports: [CommonModule, SidebarLayoutComponent],
  template: `
    <pnc-sidebar-layout
      title="Dashboard"
      sidebarTitle="Navigation"
      sidebarDescription="Navigate through different sections"
      [stepperItems]="navigationItems()"
      [headerActions]="headerActions"
      [footerSections]="footerSections">
      
      <!-- Main Content -->
      <div class="example-content">
        <h1>Dashboard Overview</h1>
        <p>This is an example of the sidebar layout component.</p>
        
        <div class="content-grid">
          <div class="content-card">
            <h3>Analytics</h3>
            <p>View your performance metrics and trends.</p>
          </div>
          
          <div class="content-card">
            <h3>Reports</h3>
            <p>Generate and download detailed reports.</p>
          </div>
          
          <div class="content-card">
            <h3>Settings</h3>
            <p>Configure your application preferences.</p>
          </div>
        </div>
      </div>
    </pnc-sidebar-layout>
  `,
  styles: [`
    .example-content {
      max-width: 800px;
    }
    
    .content-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-top: 2rem;
    }
    
    .content-card {
      padding: 1.5rem;
      border: 1px solid var(--pnc-color-border);
      border-radius: var(--pnc-radius-lg);
      background: var(--pnc-color-surface);
    }
    
    .content-card h3 {
      margin: 0 0 0.5rem 0;
      color: var(--pnc-color-primary-600);
    }
    
    .content-card p {
      margin: 0;
      color: var(--pnc-color-text-muted);
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarExampleComponent {
  readonly navigationItems = signal<StepperItem[]>([
    {
      id: 'dashboard',
      label: 'Dashboard',
      description: 'Overview and analytics',
      route: '/dashboard',
      current: true,
      icon: '📊'
    },
    {
      id: 'projects',
      label: 'Projects',
      description: 'Manage your projects',
      route: '/projects',
      icon: '📁'
    },
    {
      id: 'team',
      label: 'Team',
      description: 'Team members and roles',
      route: '/team',
      icon: '👥'
    },
    {
      id: 'reports',
      label: 'Reports',
      description: 'Generate and view reports',
      route: '/reports',
      icon: '📈'
    },
    {
      id: 'settings',
      label: 'Settings',
      description: 'Application configuration',
      route: '/settings',
      icon: '⚙️'
    }
  ]);

  readonly headerActions: HeaderAction[] = [
    {
      id: 'profile',
      label: 'Profile',
      icon: '👤',
      route: '/profile'
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: '🔔',
      action: () => console.log('Notifications clicked')
    },
    {
      id: 'logout',
      label: 'Logout',
      icon: '🚪',
      action: () => console.log('Logout clicked')
    }
  ];

  readonly footerSections: FooterSection[] = [
    {
      title: 'Support',
      items: [
        { label: 'Help Center', link: '/help' },
        { label: 'Contact Us', email: 'support@example.com' },
        { phone: '1-800-SUPPORT' }
      ]
    },
    {
      title: 'Company',
      items: [
        { label: 'About Us', link: '/about' },
        { label: 'Careers', link: '/careers' },
        { label: 'Privacy Policy', link: '/privacy' }
      ]
    }
  ];
}
