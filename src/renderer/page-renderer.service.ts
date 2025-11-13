import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, shareReplay, switchMap, tap } from 'rxjs';
import { PageConfig } from './page-schema';

interface PageCacheEntry {
  readonly id: string;
  readonly config: PageConfig;
  readonly timestamp: number;
}

interface PageManifestEntry {
  readonly id: string;
  readonly name?: string;
  readonly model: string;
  readonly title?: string;
  readonly description?: string;
}

interface PageManifest {
  readonly pages: PageManifestEntry[];
}

/**
 * Loads JSON page definitions from `assets/json-pages` and exposes their state through signals.
 * The service keeps a small in-memory cache to avoid redundant network calls during navigation.
 */
@Injectable({
  providedIn: 'root',
})
export class PageRendererService {
  private readonly cache = signal<PageCacheEntry[]>([]);
  private readonly manifestSignal = signal<PageManifest | null>(null);
  private manifestRequest$: Observable<PageManifest> | null = null;

  private readonly isLoadingSignal = signal(false);
  private readonly errorSignal = signal<string | null>(null);

  readonly isLoading = this.isLoadingSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();
  readonly lastLoadedPageId = computed(() => this.cache().at(-1)?.id ?? null);

  constructor(private readonly http: HttpClient) {}

  /**
   * Fetch a page definition by id. Results are cached in-memory and normalized to ensure
   * optional fields always have sane defaults.
   */
  loadPageConfig(pageId: string) {
    const existing = this.cache().find((entry) => entry.id === pageId);
    if (existing) {
      return of(existing.config);
    }

    this.isLoadingSignal.set(true);
    this.errorSignal.set(null);

    return this.loadManifest()
      .pipe(
        switchMap((manifest) => {
          const entry = manifest.pages.find((page) => page.id === pageId);
          const sourcePath = entry?.model ?? `${pageId}.json`;
          return this.http.get<PageConfig>(`/assets/json-pages/${sourcePath}`).pipe(
            map((config) => ({ config, entry }))
          );
        }),
        map(({ config, entry }) => ({
          id: pageId,
          config: normalizeConfig(pageId, config, entry ?? null),
          timestamp: Date.now(),
        })),
        map((cacheEntry) => {
          this.cache.update((entries) => [...entries.filter((entry) => entry.id !== pageId), cacheEntry]);
          this.isLoadingSignal.set(false);
          return cacheEntry.config;
        }),
        catchError((error: unknown) => {
          console.error('[PageRendererService] Failed to load page config', error);
          this.isLoadingSignal.set(false);
          this.errorSignal.set(`Unable to load page definition "${pageId}".`);
          return of({
            id: pageId,
            nodes: [],
          } satisfies PageConfig);
        }),
        shareReplay(1)
      );
  }

  /**
   * Manually clear the page definition cache; useful for preview workflows where JSON changes frequently.
   */
  clearCache(): void {
    this.cache.set([]);
  }

  listPages(): PageManifestEntry[] {
    return this.manifestSignal()?.pages ?? [];
  }

  private loadManifest(): Observable<PageManifest> {
    const cachedManifest = this.manifestSignal();
    if (cachedManifest) {
      return of(cachedManifest);
    }

    if (!this.manifestRequest$) {
      this.manifestRequest$ = this.http
        .get<PageManifest>('/assets/json-pages/page-config.json')
        .pipe(
          map(normalizeManifest),
          tap((manifest) => this.manifestSignal.set(manifest)),
          catchError((error) => {
            console.warn('[PageRendererService] Manifest unavailable, falling back to direct loads.', error);
            const fallback: PageManifest = { pages: [] };
            this.manifestSignal.set(fallback);
            return of(fallback);
          }),
          shareReplay(1)
        );
    }

    return this.manifestRequest$;
  }
}

function normalizeConfig(id: string, config: PageConfig, entry: PageManifestEntry | null): PageConfig {
  const metadata = { ...(config.metadata ?? {}) };
  if (!metadata.title && entry?.title) {
    metadata.title = entry.title;
  }
  if (!metadata.description && entry?.description) {
    metadata.description = entry.description;
  }

  return {
    id: config.id ?? id,
    layout: config.layout ?? 'column',
    metadata,
    nodes: config.nodes ?? [],
  };
}

function normalizeManifest(manifest: PageManifest): PageManifest {
  if (!manifest || !Array.isArray(manifest.pages)) {
    return { pages: [] };
  }
  return {
    pages: manifest.pages.map((page) => ({
      id: page.id,
      model: page.model,
      name: page.name,
      title: page.title,
      description: page.description,
    })),
  };
}