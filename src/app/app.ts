import { Component, TemplateRef, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { NgbCollapse, NgbDropdownModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { AuthService } from './services/auth';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    NgbCollapse,
    NgbDropdownModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
  animations: [
    trigger('menuLateral', [
      state('cerrado', style({ transform: 'translateX(-100%)' })),
      state('abierto', style({ transform: 'translateX(0)' })),
      transition('cerrado <=> abierto', animate('250ms ease-in-out')),
    ]),
  ],
})
export class App {
  public authService = inject(AuthService);
  private router = inject(Router);
  private modalService = inject(NgbModal);

  menuCerrado = true;
  estadoMenuLateral = signal<'cerrado' | 'abierto'>('cerrado');

  alternarMenuLateral(): void {
    this.estadoMenuLateral.update((actual) => (actual === 'cerrado' ? 'abierto' : 'cerrado'));
  }

  cerrarMenuLateral(): void {
    this.estadoMenuLateral.set('cerrado');
  }

  abrirModalCerrarSesion(contenido: TemplateRef<unknown>): void {
    this.modalService.open(contenido, { centered: true }).result.then(
      (confirmado) => {
        if (confirmado) {
          this.cerrarSesion();
        }
      },
      () => {}
    );
  }

  cerrarSesion(): void {
    this.authService.logout();
    this.cerrarMenuLateral();
    this.router.navigate(['/inicio']);
  }
}