import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, computed, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'pnc-slider',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./slider.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="slider">
      <label class="slider__label" *ngIf="label()">{{ label() }}</label>
      <input
        *ngIf="!range()"
        type="range"
        class="slider__input"
        [min]="min()"
        [max]="max()"
        [step]="step()"
        [value]="value()"
        (input)="onChangeSingle($any($event.target).valueAsNumber)"
      />
      <div class="slider__range" *ngIf="range()">
        <input
          type="range"
          class="slider__input"
          [min]="min()"
          [max]="max()"
          [step]="step()"
          [value]="rangeValues().start"
          (input)="onChangeRangeStart($any($event.target).valueAsNumber)"
        />
        <input
          type="range"
          class="slider__input"
          [min]="min()"
          [max]="max()"
          [step]="step()"
          [value]="rangeValues().end"
          (input)="onChangeRangeEnd($any($event.target).valueAsNumber)"
        />
      </div>
      <div class="slider__values">
        <span>{{ min() }}</span>
        <span *ngIf="!range()">{{ value() }}</span>
        <span *ngIf="range()">{{ rangeValues().start }} – {{ rangeValues().end }}</span>
        <span>{{ max() }}</span>
      </div>
    </div>
  `,
})
export class SliderComponent {
  readonly label = input<string | null>(null);
  readonly min = input<number>(0);
  readonly max = input<number>(100);
  readonly step = input<number>(1);
  readonly range = input<boolean>(false);
  @Input() model = 0;
  @Input() modelRange: { start: number; end: number } = { start: 0, end: 0 };
  @Output() readonly modelChange = new EventEmitter<number>();
  @Output() readonly modelRangeChange = new EventEmitter<{ start: number; end: number }>();

  readonly value = signal(0);
  readonly rangeValues = signal<{ start: number; end: number }>({ start: 0, end: 0 });

  constructor() {
    this.value.set(this.model ?? 0);
    this.rangeValues.set(this.modelRange ?? { start: 0, end: 0 });
  }

  onChangeSingle(value: number): void {
    this.value.set(value);
    this.modelChange.emit(value);
  }

  onChangeRangeStart(value: number): void {
    const current = this.rangeValues();
    const next = { start: Math.min(value, current.end), end: current.end };
    this.rangeValues.set(next);
    this.modelRangeChange.emit(next);
  }

  onChangeRangeEnd(value: number): void {
    const current = this.rangeValues();
    const next = { start: current.start, end: Math.max(value, current.start) };
    this.rangeValues.set(next);
    this.modelRangeChange.emit(next);
  }
}
