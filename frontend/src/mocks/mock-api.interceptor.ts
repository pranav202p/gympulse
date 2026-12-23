import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { delay, of } from 'rxjs';

/** tools/check-no-mocks.mjs searches production bundles for this text. */
const MOCK_MARKER = '[gympulse-mock]';

/** Long enough for loading states to be visible while developing. */
const RESPONSE_DELAY_MS = 300;

/** Responses follow backend/docs/api-contract.md, keyed by method and path. */
const responses: Readonly<Record<string, unknown>> = {
  'GET /api/v1/gyms': [
    {
      id: 'a3c5d1f0-2b6e-4c1a-8f77-0d9a1e2b3c4d',
      name: 'Sample Gym North',
      location: 'Sample Street 1',
      createdAt: '2026-10-04T09:00:00Z',
    },
    {
      id: 'b4d6e2a1-3c7f-4d2b-9a88-1e0b2f3c4d5e',
      name: 'Sample Gym South',
      location: 'Sample Street 2',
      createdAt: '2026-10-04T09:05:00Z',
    },
  ],
};

/** Answers known endpoints with sample data. Everything else goes to the backend. */
export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  const key = `${req.method} ${req.url}`;
  if (!Object.hasOwn(responses, key)) {
    return next(req);
  }

  console.info(MOCK_MARKER, key);
  const body = structuredClone(responses[key]);
  return of(new HttpResponse({ status: 200, url: req.url, body })).pipe(delay(RESPONSE_DELAY_MS));
};
