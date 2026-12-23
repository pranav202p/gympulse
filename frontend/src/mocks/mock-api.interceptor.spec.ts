import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { mockApiInterceptor } from './mock-api.interceptor';

describe('mockApiInterceptor', () => {
  let http: HttpClient;
  let backend: HttpTestingController;

  beforeEach(() => {
    vi.spyOn(console, 'info').mockImplementation(() => undefined);
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([mockApiInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    backend = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    backend.verify();
    vi.restoreAllMocks();
  });

  it('answers a mocked endpoint without calling the backend', async () => {
    const gyms = await firstValueFrom(http.get<{ name: string }[]>('/api/v1/gyms'));

    expect(gyms.map((gym) => gym.name)).toEqual(['Sample Gym North', 'Sample Gym South']);
  });

  it('passes other endpoints to the backend', async () => {
    const result = firstValueFrom(http.get('/api/v1/users/me'));
    backend.expectOne('/api/v1/users/me').flush({ name: 'from backend' });

    expect(await result).toEqual({ name: 'from backend' });
  });

  it('passes other methods on a mocked path to the backend', async () => {
    const result = firstValueFrom(http.post('/api/v1/gyms', {}));
    backend.expectOne({ method: 'POST', url: '/api/v1/gyms' }).flush({ id: '1' });

    expect(await result).toEqual({ id: '1' });
  });
});
