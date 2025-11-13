import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageRendererComponent } from '@renderer/page-renderer.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-medispa-dashboard',
  standalone: true,
  imports: [CommonModule, PageRendererComponent],
  template: `
    <section class="medispa-dashboard">
      <pnc-page-renderer pageId="medispa-dashboard"></pnc-page-renderer>
    </section>
  `,
  styleUrls: ['./medispa-dashboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MedispaDashboardComponent {}
