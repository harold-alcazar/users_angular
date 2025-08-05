import { TestBed } from '@angular/core/testing';

import { LoginService } from './login.service';

describe('LoginService', () => {
  let service: LoginService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoginService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return a mock token when login is called', async () => {
    const mockUser = { email: 'eve.holt@reqres.in', password: 'cityslicka' };
    const response = await service.login(mockUser);
    expect(response).toBeTruthy();
    expect(response.token).toBe('QpwL5tke4Pnpja7X4');
  });
});
