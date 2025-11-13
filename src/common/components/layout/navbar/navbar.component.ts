import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface NavbarLink {
  readonly label: string;
  readonly path: string;
  readonly icon?: string;
}

@Component({
  selector: 'pnc-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  styleUrls: ['./navbar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: 
    <nav class="navbar" role="navigation" aria-label="Primary navigation">
      <ul class="navbar__list">
        <li *ngFor="let link of links(); trackBy: trackByPath">
          <a
            class="navbar__link"
            [routerLink]="link.path"
            (click)="setActive(link.path)"
            [class.navbar__link--active]="activePath() === link.path"
          >
            <span class="navbar__icon" *ngIf="link.icon" aria-hidden="true">{{ link.icon }}</span>
            <span>{{ link.label }}</span>
          </a>
        </li>
      </ul>
    </nav>
  ,
})
export class NavbarComponent {
  readonly links = input<NavbarLink[]>([]);
  readonly activePath = signal<string | null>(null);

  setActive(path: string): void {
    this.activePath.set(path);
  }

  trackByPath(_: number, link: NavbarLink): string {
    return link.path;
  }
}
