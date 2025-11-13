import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface SidebarItem {
  readonly label: string;
  readonly path: string;
  readonly icon?: string;
  readonly ariaLabel?: string;
  readonly children?: SidebarItem[];
}

@Component({
  selector: 'pnc-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  styleUrls: ['./sidebar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: 
    <nav class="sidebar" aria-label="Sidebar navigation">
      <ul class="sidebar__list">
        <li *ngFor="let item of items(); trackBy: trackByPath" class="sidebar__item">
          <div
            class="sidebar__link"
            [class.sidebar__link--expandable]="item.children?.length"
            [attr.aria-expanded]="expandedPath() === item.path"
            (click)="item.children?.length ? toggle(item.path) : null"
          >
            <a
              *ngIf="!(item.children?.length)"
              [routerLink]="item.path"
              (click)=".stopPropagation()"
              [attr.aria-label]="item.ariaLabel ?? item.label"
            >
              <span class="sidebar__icon" aria-hidden="true" *ngIf="item.icon">{{ item.icon }}</span>
              <span>{{ item.label }}</span>
            </a>
            <button
              *ngIf="item.children?.length"
              type="button"
              class="sidebar__toggle"
              (click)="toggle(item.path)"
            >
              <span class="sidebar__icon" aria-hidden="true" *ngIf="item.icon">{{ item.icon }}</span>
              <span>{{ item.label }}</span>
              <span class="sidebar__chevron" aria-hidden="true">?</span>
            </button>
          </div>

          <ul class="sidebar__children" *ngIf="item.children?.length && expandedPath() === item.path">
            <li *ngFor="let child of item.children; trackBy: trackByPath" class="sidebar__child">
              <a [routerLink]="child.path" [attr.aria-label]="child.ariaLabel ?? child.label">
                {{ child.label }}
              </a>
            </li>
          </ul>
        </li>
      </ul>
    </nav>
  ,
})
export class SidebarComponent {
  readonly items = input<SidebarItem[]>([]);
  readonly expandedPath = signal<string | null>(null);

  readonly hasNestedItems = computed(() =>
    this.items().some((item) => (item.children?.length ?? 0) > 0),
  );

  toggle(path: string): void {
    this.expandedPath.update((current) => (current === path ? null : path));
  }

  trackByPath(_: number, item: SidebarItem): string {
    return item.path;
  }
}
