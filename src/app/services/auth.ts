import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private platformId = inject(PLATFORM_ID);

  // Inicializamos verificando si estamos en el navegador
  isLoggedIn = signal<boolean>(
    isPlatformBrowser(this.platformId)
      ? localStorage.getItem('sesion') === 'true'
      : false
  );

  login(usuario: string, password: string): boolean {
    const ok = usuario === 'admin' && password === '1234';
    if (ok) {
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('sesion', 'true');
      }
      this.isLoggedIn.set(true);
    }
    return ok;
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('sesion');
    }
    this.isLoggedIn.set(false);
  }
}