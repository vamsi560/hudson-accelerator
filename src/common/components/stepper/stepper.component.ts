import { ChangeDetectionStrategy, Component, computed, effect, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface StepperStep {
  readonly id: string;
  readonly label: string;
  readonly summary?: string;
  readonly optional?: boolean;
  readonly completed?: boolean;
  readonly locked?: boolean;
}

@Component({
  selector: 'pnc-stepper',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./stepper.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: 
    <ol class="stepper" role="list">
      <li
        class="stepper__item"
        *ngFor="let step of steps(); trackBy: trackById; let index = index"
        [class.stepper__item--active]="index === activeIndex()"
        [class.stepper__item--completed]="isCompleted(step, index)"
        [class.stepper__item--locked]="step.locked"
      >
        <button
          type="button"
          class="stepper__button"
          [disabled]="step.locked"
          [attr.aria-current]="index === activeIndex() ? 'step' : null"
          (click)="goTo(index)"
        >
          <span class="stepper__label">{{ step.label }}</span>
          <span class="stepper__summary" *ngIf="step.summary">{{ step.summary }}</span>
          <span class="stepper__optional" *ngIf="step.optional">{{ optionalLabel }}</span>
        </button>
      </li>
    </ol>

    <div class="stepper__controls">
      <button type="button" class="stepper__control" (click)="previous()" [disabled]="activeIndex() === 0">
        {{ backLabel }}
      </button>
      <button
        type="button"
        class="stepper__control"
        (click)="next()"
        [disabled]="!canAdvance()"
      >
        {{ nextLabel() }}
      </button>
    </div>
  ,
})
export class StepperComponent {
  readonly steps = input<StepperStep[]>([]);
  readonly initialStepId = input<string | null>(null);
  readonly optionalLabel = :Stepper optional label|:Optional;
  readonly backLabel = :Stepper back label|:Back;
  readonly continueLabel = :Stepper continue label|:Continue;
  readonly finishLabel = :Stepper finish label|:Finish;

  readonly activeIndex = signal(0);

  readonly nextLabel = computed(() =>
    this.activeIndex() >= this.steps().length - 1 ? this.finishLabel : this.continueLabel,
  );

  constructor() {
    effect(() => {
      const desiredId = this.initialStepId();
      if (!desiredId) {
        return;
      }
      const index = this.steps().findIndex((step) => step.id === desiredId);
      if (index >= 0) {
        this.activeIndex.set(index);
      }
    });
  }

  goTo(index: number): void {
    const step = this.steps()[index];
    if (!step || step.locked) {
      return;
    }
    this.activeIndex.set(index);
  }

  next(): void {
    if (this.activeIndex() < this.steps().length - 1 && this.canAdvance()) {
      this.activeIndex.update((value) => value + 1);
    }
  }

  previous(): void {
    if (this.activeIndex() > 0) {
      this.activeIndex.update((value) => value - 1);
    }
  }

  canAdvance(): boolean {
    const current = this.steps()[this.activeIndex()];
    return Boolean(current) && !current.locked;
  }

  isCompleted(step: StepperStep, index: number): boolean {
    return step.completed ?? index < this.activeIndex();
  }

  trackById(_: number, step: StepperStep): string {
    return step.id;
  }
}
