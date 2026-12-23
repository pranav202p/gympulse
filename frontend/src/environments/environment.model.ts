import { HttpInterceptorFn } from '@angular/common/http';

export interface Environment {
  readonly apiUrl: string;
  readonly wsUrl: string;
  /** Extra HTTP interceptors. Empty except in the mock configuration. */
  readonly interceptors: readonly HttpInterceptorFn[];
}
