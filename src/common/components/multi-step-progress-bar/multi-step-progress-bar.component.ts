import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface StepProgressItem {
  readonly label: string;
  readonly status: 'pending' | 'active' | 'completed';
}

@Component({
  selector: 'pnc-multi-step-progress',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./multi-step-progress-bar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol class="multi-progress">
      <li
        class="multi-progress__item"
        *ngFor="let step of steps(); let index = index"
        [attr.data-status]="step.status"
      >
        <span class="multi-progress__badge">{{ index + 1 }}</span>
        <span class="multi-progress__label">{{ step.label }}</span>
      </li>
    </ol>
  `,
})
export class MultiStepProgressBarComponent {
  readonly steps = input<StepProgressItem[]>([]);
}
