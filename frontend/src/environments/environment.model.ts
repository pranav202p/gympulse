import { HttpInterceptorFn } from '@angular/common/http';
import { Routes } from '@angular/router';

export interface Environment {
  readonly apiUrl: string;
  readonly wsUrl: string;
  /** Extra HTTP interceptors. Empty except in the mock configuration. */
  readonly interceptors: readonly HttpInterceptorFn[];
  /** Extra routes. Empty except in the mock configuration. */
  readonly routes: Routes;
}
