import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ThemePalette } from '@angular/material/core';
import { ActionConfig, ComponentNode } from '../page-schema';
import { PageRendererContextService } from '../page-renderer-context.service';

/**
 * Configurable props for buttons coming from JSON definitions.
 */
export interface DynamicButtonProps {
  readonly label?: string;
  readonly variant?: 'primary' | 'secondary' | 'tertiary' | 'warn';
  readonly actions?: ActionConfig[];
  readonly fullWidth?: boolean;
  readonly icon?: string;
}

/**
 * Wraps Angular Material buttons so JSON actions can trigger renderer context behaviour.
 */
@Component({
  selector: 'pnc-dynamic-button',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  template: `
    <button
      mat-raised-button
      [color]="materialColor"
      [class.button--full-width]="props?.fullWidth"
      type="button"
      (click)="handleClick()"
    >
      <mat-icon *ngIf="props?.icon" aria-hidden="true">{{ props?.icon }}</mat-icon>
      <span>{{ props?.label }}</span>
    </button>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        width: 100%;
      }

      button {
        width: auto;
        min-width: 12rem;
        justify-content: center;
        text-transform: none;
        font-weight: 600;
      }

      .button--full-width {
        width: 100%;
      }

      @media (max-width: 599px) {
        button {
          min-width: 100%;
        }
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicButtonComponent {
  @Input({ required: true }) node!: ComponentNode;
  @Input() props: DynamicButtonProps | null = null;
  @Output() readonly triggered = new EventEmitter<void>();

  private readonly context = inject(PageRendererContextService);

  get materialColor(): ThemePalette {
    switch (this.props?.variant) {
      case 'secondary':
        return 'accent';
      case 'warn':
        return 'warn';
      case 'tertiary':
        return undefined;
      default:
        return 'primary';
    }
  }

  handleClick(): void {
    this.triggered.emit();
    this.context.executeActions(this.props?.actions);
  }
}

