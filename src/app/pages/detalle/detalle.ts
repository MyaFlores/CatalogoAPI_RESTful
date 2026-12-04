import { Component, OnInit, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api';
import { Personaje } from '../../interfaces/personaje.interface';

@Component({
  selector: 'app-detalle',
  imports: [],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css',
})
export class DetalleComponent implements OnInit {
  private apiService = inject(ApiService);
  private router = inject(Router);

  // El ID viene directo de la URL (ej. /catalogo/1)
  id = input.required<string>();

  personaje = signal<Personaje | null>(null);
  error = signal<string | null>(null);

  ngOnInit(): void {
    const idNumero = Number(this.id());
    if (!Number.isInteger(idNumero) || idNumero <= 0) {
      this.error.set('El identificador del personaje no es válido.');
      return;
    }

    this.apiService.getById(idNumero).subscribe({
      next: (data) => this.personaje.set(data),
      error: (err: Error) =>
        this.error.set(err?.message || 'El personaje no existe o hubo un error.'),
    });
  }

  volver(): void {
    this.router.navigate(['/catalogo']);
  }
}