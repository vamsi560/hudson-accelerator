import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PageRendererComponent } from '../../../renderer/page-renderer.component';
import { HamburgerLayoutComponent, StepperItem, FooterSection } from '../../../common/components/layout';

@Component({
  selector: 'app-medispa-customer-information',
  standalone: true,
  imports: [
    CommonModule,
    PageRendererComponent,
    HamburgerLayoutComponent
  ],
  template: `
    <pnc-hamburger-layout
      title="MediSpa"
      navTitle="Quote Flow Steps"
      [stepperItems]="stepperItems()"
      [footerSections]="footerSections"
      userName="John Doe"
      userInitials="JD">
      
      <pnc-page-renderer
        pageId="medispa-customer-information">
      </pnc-page-renderer>
    </pnc-hamburger-layout>
  `,
  styleUrls: ['./medispa-customer-information.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MediSpaCustomerInformationComponent {
  private readonly router = inject(Router);

  // Stepper configuration for MediSpa flow
  readonly stepperItems = signal<StepperItem[]>([
    {
      id: 'customer-information',
      label: 'Customer Information',
      description: 'Basic business and contact details',
      route: '/medispa/customer-information',
      current: true,
      icon: '👤'
    },
    {
      id: 'quote-information',
      label: 'Quote Information',
      description: 'Coverage and policy details',
      route: '/medispa/quote-information',
      disabled: false,
      icon: '📋'
    },
    {
      id: 'quick-quote-summary',
      label: 'Quick Quote Summary',
      description: 'Review initial quote',
      disabled: true,
      icon: '📊'
    },
    {
      id: 'underwriting-questions',
      label: 'Underwriting Questions',
      description: 'Risk assessment questions',
      disabled: true,
      icon: '❓'
    },
    {
      id: 'general-liability',
      label: 'General Liability',
      description: 'Liability coverage options',
      disabled: true,
      icon: '🛡️'
    },
    {
      id: 'professional-liability',
      label: 'Professional Liability',
      description: 'Professional coverage',
      disabled: true,
      icon: '⚖️'
    },
    {
      id: 'business-property',
      label: 'Business Property',
      description: 'Property coverage',
      disabled: true,
      icon: '🏢'
    },
    {
      id: 'final-quote',
      label: 'Final Quote',
      description: 'Complete quote review',
      disabled: true,
      icon: '✅'
    }
  ]);

  // Footer configuration
  readonly footerSections: FooterSection[] = [
    {
      title: 'Underwriter Support',
      items: [
        { phone: '(919) 719-1241' },
        { email: 'pnc-client-service@gmail.com' },
        { label: 'Mon-Fri 8:00am-5:00pm' },
        { label: 'Sat-Sun 10:00am-2:00pm' }
      ]
    },
    {
      title: 'Technical Support',
      items: [
        { phone: '(919) 719-1241' },
        { email: 'pnc-applications@gmail.com' },
        { label: 'Mon-Fri 8:00am-5:00pm' },
        { label: 'Sat-Sun 10:00am-2:00pm' }
      ]
    }
  ];

  constructor() {
    // Component is ready - the PageRenderer will handle loading the JSON config
  }
}

