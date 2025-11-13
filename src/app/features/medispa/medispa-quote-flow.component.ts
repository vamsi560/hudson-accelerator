import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { CardComponent } from '../../../common/components/card/card.component';
import { ButtonComponent } from '../../../common/components/button/button.component';
import {
  MultiStepProgressBarComponent,
  StepProgressItem,
} from '../../../common/components/multi-step-progress-bar/multi-step-progress-bar.component';
import { MedispaDataService, QuoteFlowStep } from './medispa-data.service';

@Component({
  selector: 'app-medispa-quote-flow',
  standalone: true,
  imports: [CommonModule, NgIf, NgFor, CardComponent, ButtonComponent, MultiStepProgressBarComponent],
  template: `
    <section class="medispa-quote-flow" *ngIf="steps().length as count">
      <header class="medispa-quote-flow__header">
        <pnc-button variant="text" (pressed)="router.navigateByUrl('/medispa')">
          Back to Dashboard
        </pnc-button>
        <h1>MediSpa Quote Flow</h1>
        <p>Review each required step before completing the MediSpa submission.</p>
      </header>

      <pnc-multi-step-progress
        *ngIf="count > 0"
        [steps]="progressItems()"
      ></pnc-multi-step-progress>

      <div class="medispa-quote-flow__list" role="list">
        <pnc-card
          *ngFor="let step of steps(); index as index"
          role="listitem"
          [title]="step.name"
          (click)="openStep(index)"
          tabindex="0"
        >
          <div class="medispa-quote-flow__step-meta">
            <span class="medispa-quote-flow__step-index">{{ index + 1 }}</span>
            <div>
              <p class="medispa-quote-flow__endpoint">Endpoint: {{ step.endpoint }}</p>
              <p class="medispa-quote-flow__icon" *ngIf="step.icon">Icon token: {{ step.icon }}</p>
            </div>
          </div>
          <div card-actions>
            <pnc-button variant="secondary" (pressed)="openStep(index)">
              Open Step
            </pnc-button>
          </div>
        </pnc-card>
      </div>

      <footer class="medispa-quote-flow__actions" *ngIf="count > 0">
        <pnc-button (pressed)="openFirstStep()">
          Next
        </pnc-button>
      </footer>
    </section>
  `,
  styleUrls: ['./medispa-quote-flow.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MedispaQuoteFlowComponent {
  private readonly dataService = inject(MedispaDataService);
  readonly router = inject(Router);

  private readonly stepsSignal = toSignal(this.dataService.quoteFlow(), { initialValue: [] });

  readonly steps = computed(() => this.stepsSignal().filter((step): step is QuoteFlowStep => Boolean(step)));

  readonly activeIndex = signal(0);

  readonly progressItems = computed<StepProgressItem[]>(() =>
    this.steps().map((step, index): StepProgressItem => ({
      label: step.name,
      status: index < this.activeIndex() ? 'completed' : index === this.activeIndex() ? 'active' : 'pending',
    }))
  );

  openStep(index: number): void {
    const step = this.steps()[index];
    if (!step) {
      return;
    }
    this.activeIndex.set(index);
    this.router.navigate(['/medispa', this.toSlug(step.endpoint)]);
  }

  openFirstStep(): void {
    this.openStep(0);
  }

  private toSlug(endpoint: string): string {
    const key = endpoint.replace(/^\//, '').replace(/Model$/, '');
    return key
      .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
      .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
      .toLowerCase();
  }
}

