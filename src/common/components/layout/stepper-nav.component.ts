import { ChangeDetectionStrategy, Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export interface StepperItem {
  id: string;
  label: string;
  description?: string;
  route?: string;
  completed?: boolean;
  current?: boolean;
  disabled?: boolean;
  icon?: string;
}

@Component({
  selector: 'pnc-stepper-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="stepper-nav" [class.stepper-nav--vertical]="vertical">
      <ol class="stepper-nav__list">
        <li 
          class="stepper-nav__item"
          *ngFor="let step of steps; let i = index; trackBy: trackByStep"
          [class.stepper-nav__item--completed]="step.completed"
          [class.stepper-nav__item--current]="step.current"
          [class.stepper-nav__item--disabled]="step.disabled">
          
          <ng-container *ngIf="step.route && !step.disabled; else buttonStep">
            <a 
              [routerLink]="step.route"
              class="stepper-nav__link"
              (click)="onStepClick(step, i)"
              [attr.aria-current]="step.current ? 'step' : null">
              <span class="stepper-nav__marker">
                <span class="stepper-nav__number" *ngIf="!step.completed && !step.icon">{{ i + 1 }}</span>
                <span class="stepper-nav__icon" *ngIf="step.icon && !step.completed">{{ step.icon }}</span>
                <span class="stepper-nav__check" *ngIf="step.completed">✓</span>
              </span>
              <div class="stepper-nav__content">
                <span class="stepper-nav__label">{{ step.label }}</span>
                <span class="stepper-nav__description" *ngIf="step.description">{{ step.description }}</span>
              </div>
            </a>
          </ng-container>

          <ng-template #buttonStep>
            <button 
              type="button"
              class="stepper-nav__link stepper-nav__link--button"
              [disabled]="step.disabled"
              (click)="onStepClick(step, i)"
              [attr.aria-current]="step.current ? 'step' : null">
              <span class="stepper-nav__marker">
                <span class="stepper-nav__number" *ngIf="!step.completed && !step.icon">{{ i + 1 }}</span>
                <span class="stepper-nav__icon" *ngIf="step.icon && !step.completed">{{ step.icon }}</span>
                <span class="stepper-nav__check" *ngIf="step.completed">✓</span>
              </span>
              <div class="stepper-nav__content">
                <span class="stepper-nav__label">{{ step.label }}</span>
                <span class="stepper-nav__description" *ngIf="step.description">{{ step.description }}</span>
              </div>
            </button>
          </ng-template>

          <!-- Connector line -->
          <div class="stepper-nav__connector" *ngIf="i < steps.length - 1"></div>
        </li>
      </ol>
    </nav>
  `,
  styleUrls: ['./stepper-nav.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepperNavComponent {
  @Input() steps: StepperItem[] = [];
  @Input() vertical = true;
  @Input() showDescriptions = true;

  @Output() stepClick = new EventEmitter<{step: StepperItem, index: number}>();

  onStepClick(step: StepperItem, index: number): void {
    if (!step.disabled) {
      this.stepClick.emit({ step, index });
    }
  }

  trackByStep(index: number, step: StepperItem): string {
    return step.id;
  }
}
