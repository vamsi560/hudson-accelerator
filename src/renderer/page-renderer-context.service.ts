import { Injectable, Injector, Signal, computed, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ValidatorFn, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { startWith } from 'rxjs';
import { Router } from '@angular/router';
import {
  ActionConfig,
  BindingConfig,
  ComponentNode,
  PageNode,
  ValidatorConfig,
  VisibilityCondition,
} from './page-schema';

export interface RendererContext {
  readonly form: FormGroup;
  readonly values: Signal<Record<string, unknown>>;
  readonly injector: Injector;

  registerBindings(node: ComponentNode): Record<string, FormControl>;
  evaluateVisibility(node: PageNode): boolean;
  executeActions(actions?: ActionConfig[]): void;
}

/**
 * Provides shared context (form group, value signals, helpers) for the page renderer hierarchy.
 * Every `pnc-page-renderer` instantiates its own scoped context service.
 */
@Injectable()
export class PageRendererContextService implements RendererContext {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  readonly form = this.fb.group({});

  private readonly valuesSignal = toSignal(
    this.form.valueChanges.pipe(startWith(this.form.getRawValue())),
    {
      initialValue: this.form.getRawValue(),
    }
  );

  readonly values = computed(() => this.valuesSignal());

  constructor(readonly injector: Injector) {}

  registerBindings(node: ComponentNode): Record<string, FormControl> {
    const bindings = node.bindings ?? [];
    const controls: Record<string, FormControl> = {};

    bindings.forEach((binding) => {
      const control = this.ensureControl(binding, node);
      controls[binding.formControl] = control;
    });

    return controls;
  }

  evaluateVisibility(node: PageNode): boolean {
    const condition = node.visibility;
    if (!condition) {
      return true;
    }
    try {
      const values = this.values();
      // eslint-disable-next-line no-new-func
      const fn = new Function('values', `return (${condition.expression});`);
      const result = fn(values);
      return Boolean(result);
    } catch (error) {
      console.warn('[PageRenderer] visibility evaluation error', error);
      return true;
    }
  }

  executeActions(actions?: ActionConfig[]): void {
    if (!actions?.length) {
      return;
    }

    for (const action of actions) {
      switch (action.type) {
        case 'navigate':
          if (action.route) {
            this.router.navigateByUrl(action.route).catch((err) => console.error(err));
          }
          break;
        case 'submit':
          this.form.markAllAsTouched();
          if (this.form.valid) {
            console.info('[PageRenderer] form submitted', this.values());
          }
          break;
        case 'emit':
        case 'custom':
          if (action.event === 'resetForm') {
            this.form.reset();
            break;
          }
          console.info('[PageRenderer] action executed', action);
          break;
        default:
          console.info('[PageRenderer] action executed', action);
          break;
      }
    }
  }

  private ensureControl(binding: BindingConfig, node: ComponentNode): FormControl {
    const existing = this.form.get(binding.formControl);
    if (existing) {
      return existing as FormControl;
    }

    const validators = resolveValidators(node.validators ?? []);
    const control = new FormControl(binding.defaultValue ?? null, validators);

    this.form.addControl(binding.formControl, control);
    return control;
  }
}

function resolveValidators(configs: readonly ValidatorConfig[]): ValidatorFn[] {
  const validators: ValidatorFn[] = [];
  for (const config of configs) {
    const validator = createValidator(config);
    if (validator) {
      validators.push(validator);
    }
  }
  return validators;
}

function createValidator(config: ValidatorConfig): ValidatorFn | null {
  switch (config.type) {
    case 'required':
      return Validators.required;
    case 'min':
      return Validators.min(Number(config.value ?? 0));
    case 'max':
      return Validators.max(Number(config.value ?? 0));
    case 'minLength':
      return Validators.minLength(Number(config.value ?? 0));
    case 'maxLength':
      return Validators.maxLength(Number(config.value ?? 0));
    case 'pattern':
      return Validators.pattern(String(config.value ?? ''));
    case 'email':
      return Validators.email;
    case 'custom':
      if (!config.expression) {
        return null;
      }
      // eslint-disable-next-line no-new-func
      const fn = new Function('value', `return (${config.expression});`);
      const validator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
        try {
          return fn(control.value) ? null : { custom: config.message ?? 'Invalid value' };
        } catch (error) {
          console.warn('[PageRenderer] validator evaluation error', error);
          return { custom: config.message ?? 'Invalid value' };
        }
      };
      return validator;
    default:
      return null;
  }
}

