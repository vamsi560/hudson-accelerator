import { ChangeDetectionStrategy, Component, Input, computed, effect, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface VideoSlide {
  readonly src: string;
  readonly type?: string;
  readonly title: string;
}

@Component({
  selector: 'pnc-video-carousel',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./video-carousel.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="video-carousel" role="region" [attr.aria-roledescription]="carouselLabel">
      <div class="video-carousel__viewport">
        <video
          *ngIf="activeVideo() as video"
          class="video-carousel__player"
          controls
          [attr.title]="video.title"
        >
          <source [src]="video.src" [attr.type]="video.type ?? 'video/mp4'" />
          {{ fallbackText }}
        </video>
      </div>
      <div class="video-carousel__controls">
        <button type="button" (click)="previous()" aria-label="{{ prevLabel }}">‹</button>
        <button type="button" (click)="next()" aria-label="{{ nextLabel }}">›</button>
      </div>
      <ol class="video-carousel__list">
        <li *ngFor="let video of videos(); let i = index" [attr.aria-current]="currentIndex() === i" (click)="goTo(i)">
          {{ video.title }}
        </li>
      </ol>
    </section>
  `,
})
export class VideoCarouselComponent {
  readonly videos = input<VideoSlide[]>([]);
  readonly autoPlayMs = input<number | null>(null);
  @Input() startIndex = 0;

  readonly currentIndex = signal(0);
  readonly carouselLabel = $localize`:Video carousel role description|:Video carousel`;
  readonly fallbackText = $localize`:Video fallback|:Your browser does not support embedded videos.`;
  readonly prevLabel = $localize`:Video carousel previous|:Previous video`;
  readonly nextLabel = $localize`:Video carousel next|:Next video`;

  readonly activeVideo = computed(() => this.videos()[this.currentIndex()] ?? null);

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
    const total = this.videos().length;
    this.currentIndex.update((value) => (total === 0 ? 0 : (value + 1) % total));
  }

  previous(): void {
    const total = this.videos().length;
    this.currentIndex.update((value) => (total === 0 ? 0 : (value - 1 + total) % total));
  }

  goTo(index: number): void {
    this.currentIndex.set(index);
  }
}
