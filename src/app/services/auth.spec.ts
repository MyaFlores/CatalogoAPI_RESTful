import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('debe iniciar sesión con credenciales válidas y cerrar sesión correctamente', () => {
    expect(service.login('admin', '1234')).toBe(true);
    expect(service.isLoggedIn()).toBe(true);

    service.logout();
    expect(service.isLoggedIn()).toBe(false);
  });

  it('debe rechazar credenciales inválidas', () => {
    expect(service.login('admin', 'wrong')).toBe(false);
    expect(service.isLoggedIn()).toBe(false);
  });
});