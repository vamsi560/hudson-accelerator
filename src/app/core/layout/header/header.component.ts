import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'app-header-host' }
})
export class HeaderComponent {
  readonly userName = input<string>('John Doe');
  readonly userLabel = computed(() => `Signed in as ${this.userName()}`);
  readonly initials = computed(() => this.userName().split(/\s+/).map(p => p[0]).join('').slice(0,2).toUpperCase());
}
