import { ChangeDetectionStrategy, Component, Input, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TextAreaComponent } from '../../common/components/text-area/text-area.component';
import { ComponentNode } from '../page-schema';
import { PageRendererContextService } from '../page-renderer-context.service';

/**
 * Configuration contract for text areas in JSON layouts.
 */
export interface DynamicTextAreaProps {
  readonly label?: string;
  readonly placeholder?: string;
  readonly rows?: number;
  readonly hint?: string;
  readonly autoGrow?: boolean;
}

/**
 * Binds a shared `pnc-text-area` component to the renderer context while preserving responsiveness.
 */
@Component({
  selector: 'pnc-dynamic-text-area',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TextAreaComponent],
  template: `
    <pnc-text-area
      class="dynamic-text-area"
      [label]="props?.label ?? node.id ?? ''"
      [placeholder]="props?.placeholder ?? ''"
      [rows]="props?.rows ?? 3"
      [hint]="props?.hint ?? null"
      [model]="control()?.value ?? ''"
      (modelChange)="onValueChange($event)"
    ></pnc-text-area>
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
      }

      .dynamic-text-area {
        width: 100%;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicTextAreaComponent implements OnInit {
  @Input({ required: true }) node!: ComponentNode;
  @Input() props: DynamicTextAreaProps | null = null;

  readonly control = signal<FormControl | null>(null);

  private readonly context = inject(PageRendererContextService);

  ngOnInit(): void {
    const bindings = this.context.registerBindings(this.node);
    const [firstControl] = Object.values(bindings);
    this.control.set(firstControl ?? null);
  }

  onValueChange(value: unknown): void {
    const control = this.control();
    if (!control) {
      return;
    }
    control.setValue(value ?? '');
    control.markAsDirty();
  }
}

