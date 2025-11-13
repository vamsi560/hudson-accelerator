import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, shareReplay } from 'rxjs/operators';
import { Observable } from 'rxjs';

interface MediSpaConfig {
  readonly quoteFlow: QuoteFlowStep[];
  readonly customerInformationModel?: MediSpaModel;
  readonly quoteInformationModel?: MediSpaModel;
}

export interface QuoteFlowStep {
  readonly id: string;
  readonly name: string;
  readonly endpoint: string;
  readonly icon: string;
}

export interface MediSpaModel {
  readonly fields?: MediSpaField[];
  readonly buttons?: MediSpaButton[];
}

export interface MediSpaField {
  readonly label?: string;
  readonly name?: string;
  readonly component: string;
  readonly type?: string;
  readonly placeholder?: string;
  readonly value?: unknown;
  readonly options?: MediSpaOption[];
  readonly dependsOn?: MediSpaDependency[];
  readonly hideWhenDepNotMet?: boolean;
  readonly validationRules?: MediSpaValidationRules;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
  readonly fullRow?: boolean;
}

export interface MediSpaButton {
  readonly label: string;
  readonly type: string;
}

export interface MediSpaOption {
  readonly label: string;
  readonly value: string;
}

export interface MediSpaDependency {
  readonly elementId: string;
  readonly equals: string;
}

export interface MediSpaValidationRules {
  readonly required?: { value?: boolean; errMessage?: string };
  readonly min?: { value?: number; errMessage?: string };
  readonly max?: { value?: number; errMessage?: string };
}

@Injectable({ providedIn: 'root' })
export class MedispaDataService {
  private readonly data$ = this.http
    .get<MediSpaConfig>('assets/json-pages/medispa.json')
    .pipe(shareReplay(1));

  constructor(private readonly http: HttpClient) {}

  quoteFlow(): Observable<QuoteFlowStep[]> {
    return this.data$.pipe(map((config) => config.quoteFlow ?? []));
  }

  customerInformation(): Observable<MediSpaModel | null> {
    return this.data$.pipe(map((config) => config.customerInformationModel ?? null));
  }

  quoteInformation(): Observable<MediSpaModel | null> {
    return this.data$.pipe(map((config) => config.quoteInformationModel ?? null));
  }
}

