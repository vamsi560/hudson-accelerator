import { ChangeDetectionStrategy, Component, Input, computed, effect, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ImageSlide {
  readonly src: string;
  readonly alt: string;
}

@Component({
  selector: 'pnc-image-carousel',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./image-carousel.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="image-carousel" role="region" [attr.aria-roledescription]="carouselLabel">
      <div class="image-carousel__viewport">
        <figure class="image-carousel__slide" *ngIf="activeSlide() as slide">
          <img [src]="slide.src" [alt]="slide.alt" />
        </figure>
      </div>
      <div class="image-carousel__controls">
        <button type="button" (click)="previous()" aria-label="{{ prevLabel }}">‹</button>
        <button type="button" (click)="next()" aria-label="{{ nextLabel }}">›</button>
      </div>
      <ul class="image-carousel__dots">
        <li *ngFor="let slide of slides(); let i = index" (click)="goTo(i)" [attr.aria-current]="currentIndex() === i">
          ?
        </li>
      </ul>
    </section>
  `,
})
export class ImageCarouselComponent {
  readonly slides = input<ImageSlide[]>([]);
  readonly autoPlayMs = input<number | null>(5000);
  @Input() startIndex = 0;

  readonly currentIndex = signal(0);
  readonly carouselLabel = $localize`:Carousel role description|:Image carousel`;
  readonly prevLabel = $localize`:Carousel previous|:Previous slide`;
  readonly nextLabel = $localize`:Carousel next|:Next slide`;

  readonly activeSlide = computed(() => this.slides()[this.currentIndex()] ?? null);

  constructor() {
    effect(() => {
      this.currentIndex.set(this.startIndex ?? 0);
    });

    effect(() => {
      const duration = this.autoPlayMs();
      if (!duration) {
        return;
      }
      const timer = setInterval(() => this.next(), duration);
      return () => clearInterval(timer);
    });
  }

  next(): void {
    const total = this.slides().length;
    this.currentIndex.update((value) => (total === 0 ? 0 : (value + 1) % total));
  }

  previous(): void {
    const total = this.slides().length;
    this.currentIndex.update((value) => (total === 0 ? 0 : (value - 1 + total) % total));
  }

  goTo(index: number): void {
    this.currentIndex.set(index);
  }
}
