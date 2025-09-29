import { HTTP_INTERCEPTORS, HttpClient } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AuthInterceptor } from './auth.interceptor';

describe('AuthInterceptor', () => {
  let http: HttpTestingController;
  let client: HttpClient;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [{ provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }]
    });
    http = TestBed.inject(HttpTestingController);
    client = TestBed.inject(HttpClient);
    localStorage.setItem('accessToken', 'abc');
  });

  it('adds Authorization header', () => {
    client.get('/test').subscribe();
    const req = http.expectOne('/test');
    expect(req.request.headers.get('Authorization')).toBe('Bearer abc');
  });
});
