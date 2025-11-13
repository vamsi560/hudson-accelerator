import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type CardVariant = 'default' | 'success' | 'warning' | 'error' | 'info';

@Component({
  selector: 'pnc-card',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="card" [attr.data-variant]="variant()">
      <header class="card__header" *ngIf="title()">
        <h3>{{ title() }}</h3>
        <ng-content select="[card-actions]"></ng-content>
      </header>
      <section class="card__body">
        <ng-content></ng-content>
      </section>
      <footer class="card__footer" *ngIf="footer()">
        {{ footer() }}
      </footer>
    </article>
  `,
})
export class CardComponent {
  readonly title = input<string | null>(null);
  readonly footer = input<string | null>(null);
  readonly variant = input<CardVariant>('default');
}
