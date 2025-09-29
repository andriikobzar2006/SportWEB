import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let svc: AuthService;
  let http: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    svc = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  it('saves token on login', () => {
    svc.login({ email: 'a@a.com', password: 'pass' }).subscribe();
    const req = http.expectOne('/login');
    req.flush({ accessToken: 'token', user: { id: 1, email: 'a@a.com' } });
    expect(localStorage.getItem('accessToken')).toBe('token');
  });
});
