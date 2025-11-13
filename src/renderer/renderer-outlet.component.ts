import { NgComponentOutlet, NgForOf, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault, NgTemplateOutlet, NgStyle, NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, Inject, Input, Type } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { PNC_COMPONENT_REGISTRY } from './component-registry';
import { ComponentKind, ComponentNode, LayoutKind, LayoutNode, PageNode } from './page-schema';
import { PageRendererContextService } from './page-renderer-context.service';

/**
 * Renders a list of JSON page nodes recursively. Layout nodes (row, column, section, etc.)
 * are mapped to responsive containers while leaf nodes instantiate dynamic components via
 * `NgComponentOutlet`.
 */
@Component({
  selector: 'pnc-renderer-outlet',
  standalone: true,
  imports: [NgForOf, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault, NgComponentOutlet, NgTemplateOutlet, NgStyle, NgClass, MatCardModule],
  template: `
    <ng-template #nodeTemplate let-node>
      <ng-container *ngIf="context.evaluateVisibility(node)">
        <ng-container [ngSwitch]="node.type">
          <div
            *ngSwitchCase="'row'"
            [ngClass]="getLayoutClasses(node, 'layout', 'layout--row')"
            [attr.data-node-id]="node.id ?? null"
            [ngStyle]="getLayoutStyles(node)"
          >
            <ng-container *ngFor="let child of node.children ?? []">
              <ng-container *ngTemplateOutlet="nodeTemplate; context: { $implicit: child }"></ng-container>
            </ng-container>
          </div>

          <div
            *ngSwitchCase="'column'"
            [ngClass]="getLayoutClasses(node, 'layout', 'layout--column')"
            [attr.data-node-id]="node.id ?? null"
            [ngStyle]="getLayoutStyles(node)"
          >
            <ng-container *ngFor="let child of node.children ?? []">
              <ng-container *ngTemplateOutlet="nodeTemplate; context: { $implicit: child }"></ng-container>
            </ng-container>
          </div>

          <div
            *ngSwitchCase="'stack'"
            [ngClass]="getLayoutClasses(node, 'layout', 'layout--stack')"
            [attr.data-node-id]="node.id ?? null"
            [ngStyle]="getLayoutStyles(node)"
          >
            <ng-container *ngFor="let child of node.children ?? []">
              <ng-container *ngTemplateOutlet="nodeTemplate; context: { $implicit: child }"></ng-container>
            </ng-container>
          </div>

          <section *ngSwitchCase="'section'" [ngClass]="getLayoutClasses(node, 'layout', 'layout--section')" [attr.data-node-id]="node.id ?? null">
            <header *ngIf="node.props?.['title']" class="layout__section-title">
              {{ node.props?.['title'] }}
            </header>
            <ng-container *ngFor="let child of node.children ?? []">
              <ng-container *ngTemplateOutlet="nodeTemplate; context: { $implicit: child }"></ng-container>
            </ng-container>
          </section>

          <mat-card *ngSwitchCase="'card'" [ngClass]="getLayoutClasses(node, 'layout', 'layout--card')" [attr.data-node-id]="node.id ?? null">
            <mat-card-header *ngIf="node.props?.['title'] || node.props?.['subtitle']">
              <mat-card-title *ngIf="node.props?.['title']">{{ node.props?.['title'] }}</mat-card-title>
              <mat-card-subtitle *ngIf="node.props?.['subtitle']">{{ node.props?.['subtitle'] }}</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <ng-container *ngFor="let child of node.children ?? []">
                <ng-container *ngTemplateOutlet="nodeTemplate; context: { $implicit: child }"></ng-container>
              </ng-container>
            </mat-card-content>
          </mat-card>

          <ng-container *ngSwitchDefault>
            <ng-container *ngIf="resolveComponentForNode(node) as componentRef">
              <ng-container *ngComponentOutlet="componentRef; inputs: resolveInputsForNode(node)"></ng-container>
            </ng-container>
          </ng-container>
        </ng-container>
      </ng-container>
    </ng-template>

    <ng-container *ngFor="let node of nodes">
      <ng-container *ngTemplateOutlet="nodeTemplate; context: { $implicit: node }"></ng-container>
    </ng-container>
  `,
  styles: [
    `
      :host {
        display: contents;
      }

      .layout {
        display: flex;
        gap: var(--pnc-spacing-4);
        width: 100%;
      }

      .layout--row {
        flex-wrap: wrap;
        flex-direction: row;
      }

      .layout--column {
        flex-direction: column;
      }

      .layout--stack {
        flex-direction: column;
        gap: var(--pnc-spacing-3);
      }

      .layout--section {
        flex-direction: column;
        padding: var(--pnc-spacing-5);
        background-color: var(--pnc-color-surface-muted);
        border-radius: var(--pnc-radius-lg);
        box-shadow: var(--pnc-shadow-xs);
      }

      .layout--card {
        width: 100%;
      }

      .layout--component {
        flex-direction: column;
      }

      .layout__section-title {
        font-size: var(--pnc-font-size-lg);
        font-weight: var(--pnc-font-weight-semibold);
        margin-bottom: var(--pnc-spacing-3);
      }

      @media (max-width: 959px) {
        .layout--row {
          flex-direction: column;
        }
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RendererOutletComponent {
  @Input({ required: true }) nodes: readonly PageNode[] = [];

  private readonly layoutKinds = new Set<LayoutKind>(['row', 'column', 'section', 'card', 'stack']);

  constructor(
    @Inject(PNC_COMPONENT_REGISTRY) private readonly registry: Record<ComponentKind, Type<unknown>>,
    readonly context: PageRendererContextService
  ) {}

  resolveComponentForNode(node: PageNode): Type<unknown> | null {
    if (this.isLayoutNode(node)) {
      return null;
    }

    return this.registry[node.type as ComponentKind] ?? null;
  }

  resolveInputsForNode(node: PageNode): Record<string, unknown> {
    if (this.isLayoutNode(node)) {
      return {};
    }

    const componentNode = node as ComponentNode;
    return {
      node: componentNode,
      props: componentNode.props ?? null,
    };
  }

  getLayoutStyles(node: PageNode): Record<string, string> | null {
    if (!this.isLayoutNode(node)) {
      return null;
    }

    const span = Number(node.props?.['span'] ?? node.props?.['flex']);
    const minWidth = node.props?.['minWidth'];
    const styles: Record<string, string> = {};

    if (!Number.isNaN(span) && span > 0) {
      const width = `${Math.min(Math.max(span, 1), 12) * (100 / 12)}%`;
      styles['flex'] = `0 0 ${width}`;
      styles['max-width'] = width;
    }

    if (typeof minWidth === 'string') {
      styles['min-width'] = minWidth;
    }

    return Object.keys(styles).length ? styles : null;
  }

  getLayoutClasses(node: PageNode, ...baseClasses: string[]): string[] {
    if (!this.isLayoutNode(node)) {
      return baseClasses;
    }
    const custom = typeof node.props?.['className'] === 'string' ? node.props?.['className'].trim() : '';
    return custom ? [...baseClasses, custom] : baseClasses;
  }

  private isLayoutNode(node: PageNode): node is LayoutNode {
    return this.layoutKinds.has(node.type as LayoutKind);
  }
}

