import { ChangeDetectionStrategy, Component, computed, effect, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TabNavItem {
  readonly label: string;
  readonly id: string;
  readonly disabled?: boolean;
}

@Component({
  selector: 'pnc-tab-nav',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./tab-nav.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: 
    <nav class="tab-nav" role="tablist">
      <button
        type="button"
        class="tab-nav__tab"
        *ngFor="let tab of tabs(); trackBy: trackById; let i = index"
        [attr.id]="tab.id"
        role="tab"
        [attr.aria-selected]="activeIndex() === i"
        [attr.tabindex]="activeIndex() === i ? 0 : -1"
        [disabled]="tab.disabled"
        (click)="activate(i)"
        (keydown.enter)="activate(i)"
        (keydown.space)="activate(i)"
      >
        {{ tab.label }}
      </button>
    </nav>
  ,
})
export class TabNavComponent {
  readonly tabs = input<TabNavItem[]>([]);
  readonly defaultActiveId = input<string | null>(null);

  readonly activeIndex = signal(0);

  readonly activeTab = computed(() => this.tabs()[this.activeIndex()] ?? null);

  constructor() {
    effect(() => {
      const startId = this.defaultActiveId();
      if (!startId) {
        return;
      }
      const index = this.tabs().findIndex((tab) => tab.id === startId);
      if (index >= 0) {
        this.activeIndex.set(index);
      }
    });
  }

  activate(index: number): void {
    const tab = this.tabs()[index];
    if (!tab || tab.disabled) {
      return;
    }
    this.activeIndex.set(index);
  }

  trackById(_: number, tab: TabNavItem): string {
    return tab.id;
  }
}
