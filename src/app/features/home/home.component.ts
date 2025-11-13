import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <h1>Welcome to {{ title }}</h1>
  `,
  styles: [`
    :host {
      display: block;
      padding: 2rem;
    }
  `],
})
export class HomeComponent {
  title = 'PNC UI Accelerator';
}