import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageRendererComponent } from '@renderer/page-renderer.component';

@Component({
  selector: 'app-fnol',
  standalone: true,
  imports: [PageRendererComponent],
  template: `
    <section class="fnol">
      <header class="fnol__header">
        <h1>First Notice of Loss</h1>
        <p>
          Provide the incident details below. Required fields help us triage the claim and connect you with the right
          adjuster.
        </p>
      </header>

      <pnc-page-renderer pageId="fnol" class="fnol__renderer"></pnc-page-renderer>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
      }

      .fnol {
        display: flex;
        flex-direction: column;
        gap: var(--pnc-spacing-6);
        margin-inline: auto;
        max-width: 72rem;
        padding: clamp(1.5rem, 4vw, 3rem);
      }

      .fnol__header {
        display: flex;
        flex-direction: column;
        gap: var(--pnc-spacing-2);
        color: var(--pnc-color-text);
      }

      .fnol__header h1 {
        margin: 0;
        font-size: var(--pnc-font-size-2xl);
        font-weight: var(--pnc-font-weight-semibold);
      }

      .fnol__header p {
        margin: 0;
        color: var(--pnc-color-text-muted);
        font-size: var(--pnc-font-size-md);
      }

      .fnol__renderer {
        width: 100%;
      }

      @media (max-width: 599px) {
        .fnol {
          padding: clamp(1rem, 6vw, 1.5rem);
        }
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FnolComponent {}

