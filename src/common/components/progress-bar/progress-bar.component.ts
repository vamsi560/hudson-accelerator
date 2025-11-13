import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ProgressVariant = 'linear' | 'circular';

@Component({
  selector: 'pnc-progress-bar',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./progress-bar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: 
    <div class="progress" [attr.data-variant]="variant()">
      <div *ngIf="variant() === 'linear'" class="progress__linear">
        <div class="progress__track">
          <div class="progress__value" [style.width.%]="clampedValue()"></div>
        </div>
        <span class="progress__label" *ngIf="showLabel()">{{ clampedValue() }}%</span>
      </div>

      <svg *ngIf="variant() === 'circular'" class="progress__circular" viewBox="0 0 36 36" role="img">
        <circle class="progress__background" cx="18" cy="18" r="16"></circle>
        <circle
          class="progress__foreground"
          cx="18"
          cy="18"
          r="16"
          [attr.stroke-dasharray]="circumference"
          [attr.stroke-dashoffset]="dashOffset()"
        ></circle>
        <text x="18" y="20" text-anchor="middle" class="progress__label" *ngIf="showLabel()">
          {{ clampedValue() }}%
        </text>
      </svg>
    </div>
  ,
})
export class ProgressBarComponent {
  readonly value = input<number>(0);
  readonly variant = input<ProgressVariant>('linear');
  readonly showLabel = input<boolean>(true);

  readonly clampedValue = computed(() => Math.min(100, Math.max(0, this.value())));
  readonly circumference = 2 * Math.PI * 16;
  readonly dashOffset = computed(() => this.circumference * (1 - this.clampedValue() / 100));
}
