import { mockApiInterceptor } from '../mocks/mock-api.interceptor';
import { Environment } from './environment.model';

/** Replaces environment.ts in the `mock` configuration only (see angular.json). */
export const environment: Environment = {
  apiUrl: '/api/v1',
  wsUrl: '/ws',
  interceptors: [mockApiInterceptor],
  routes: [
    {
      path: 'gallery',
      title: 'GymPulse gallery',
      loadComponent: () => import('../mocks/gallery/gallery.component'),
    },
  ],
};
