import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, Input, OnChanges, SimpleChanges, computed, signal } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PageRendererService } from './page-renderer.service';
import { PageRendererContextService } from './page-renderer-context.service';
import { PageConfig, PageNode } from './page-schema';
import { RendererOutletComponent } from './renderer-outlet.component';

/**
 * Root component that loads a JSON page definition and renders it using the renderer outlet.
 * It exposes the underlying form group and render state through signals for template bindings.
 */
@Component({
  selector: 'pnc-page-renderer',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RendererOutletComponent, MatProgressSpinnerModule],
  providers: [PageRendererContextService],
  template: `
    <section class="page-renderer">
      <header class="page-renderer__header" *ngIf="metadata()?.title || metadata()?.description">
        <h1 class="page-renderer__title" *ngIf="metadata()?.title">{{ metadata()?.title }}</h1>
        <p class="page-renderer__description" *ngIf="metadata()?.description">{{ metadata()?.description }}</p>
      </header>

      <form class="page-renderer__content" [formGroup]="context.form">
        <ng-container *ngIf="isReady(); else loadingOrError">
          <pnc-renderer-outlet [nodes]="nodes()"></pnc-renderer-outlet>
        </ng-container>
      </form>

      <ng-template #loadingOrError>
        <div class="page-renderer__state">
          <mat-progress-spinner *ngIf="isLoading()" mode="indeterminate"></mat-progress-spinner>
          <p class="page-renderer__error" *ngIf="error()">{{ error() }}</p>
        </div>
      </ng-template>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
      }

      .page-renderer {
        display: flex;
        flex-direction: column;
        gap: var(--pnc-spacing-6);
        padding: clamp(1.5rem, 5vw, 3rem);
        background-color: var(--pnc-color-surface);
        border-radius: var(--pnc-radius-xl);
        box-shadow: var(--pnc-shadow-sm);
      }

      .page-renderer__header {
        display: flex;
        flex-direction: column;
        gap: var(--pnc-spacing-2);
        border-bottom: 1px solid var(--pnc-color-border);
        padding-bottom: var(--pnc-spacing-3);
      }

      .page-renderer__title {
        margin: 0;
        font-size: var(--pnc-font-size-2xl);
        font-weight: var(--pnc-font-weight-semibold);
      }

      .page-renderer__description {
        margin: 0;
        color: var(--pnc-color-text-muted);
        font-size: var(--pnc-font-size-md);
      }

      .page-renderer__content {
        display: flex;
        flex-direction: column;
        gap: var(--pnc-spacing-5);
      }

      .page-renderer__state {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: var(--pnc-spacing-3);
        min-height: 12rem;
      }

      .page-renderer__error {
        color: var(--pnc-color-error);
        font-weight: var(--pnc-font-weight-medium);
      }

      @media (max-width: 599px) {
        .page-renderer {
          padding: clamp(1rem, 6vw, 1.5rem);
        }
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageRendererComponent implements OnChanges {
  /**
   * Optional identifier of the JSON page file under `assets/json-pages`.
   * When provided, the renderer will fetch the configuration automatically.
   */
  @Input() pageId: string | null = null;

  /**
   * Alternatively, a pre-fetched config can be provided directly.
   */
  @Input() config: PageConfig | null = null;

  private readonly configSignal = signal<PageConfig | null>(null);
  readonly nodes = computed<readonly PageNode[]>(() => this.configSignal()?.nodes ?? []);
  readonly metadata = computed(() => this.configSignal()?.metadata ?? null);

  readonly isLoading = this.rendererService.isLoading;
  readonly error = this.rendererService.error;
  readonly isReady = computed(() => Boolean(this.configSignal()));

  constructor(
    private readonly rendererService: PageRendererService,
    readonly context: PageRendererContextService,
    private readonly destroyRef: DestroyRef
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['config']) {
      this.configSignal.set(this.config);
    }

    if (changes['pageId'] && this.pageId) {
      this.loadConfig(this.pageId);
    }

    if (changes['pageId'] && !this.pageId) {
      this.configSignal.set(null);
    }
  }

  private loadConfig(pageId: string): void {
    this.rendererService
      .loadPageConfig(pageId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((config) => this.configSignal.set(config));
  }
}

