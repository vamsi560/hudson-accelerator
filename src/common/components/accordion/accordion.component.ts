import { ChangeDetectionStrategy, Component, effect, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface AccordionItem {
  readonly id: string;
  readonly title: string;
  readonly content: string;
  readonly disabled?: boolean;
}

@Component({
  selector: 'pnc-accordion',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./accordion.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="accordion">
      <article class="accordion__item" *ngFor="let item of items(); trackBy: trackById">
        <button
          type="button"
          class="accordion__trigger"
          [attr.aria-expanded]="expandedId() === item.id"
          [disabled]="item.disabled"
          (click)="toggle(item.id)"
        >
          {{ item.title }}
          <span class="accordion__icon" aria-hidden="true">{{ expandedId() === item.id ? '?' : '?' }}</span>
        </button>
        <div class="accordion__panel" *ngIf="expandedId() === item.id" role="region">
          {{ item.content }}
        </div>
      </article>
    </section>
  `,
})
export class AccordionComponent {
  readonly items = input<AccordionItem[]>([]);
  readonly defaultExpandedId = input<string | null>(null);
  readonly expandedId = signal<string | null>(null);

  constructor() {
    effect(() => {
      this.expandedId.set(this.defaultExpandedId());
    });
  }

  toggle(id: string): void {
    this.expandedId.update((current) => (current === id ? null : id));
  }

  trackById(_: number, item: AccordionItem): string {
    return item.id;
  }
}
