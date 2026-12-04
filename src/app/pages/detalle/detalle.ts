import { Component, OnInit, inject, input, signal } from '@angular/core';
import { ApiService } from '../../services/api';
import { Personaje } from '../../interfaces/personaje.interface';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detalle',
  imports: [CommonModule],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css'
})
export class DetalleComponent implements OnInit {
  private apiService = inject(ApiService);
  private router = inject(Router);

  // El ID viene directo de la URL (ej. /catalogo/1)
  id = input.required<string>();
  
  personaje = signal<Personaje | null>(null);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.apiService.getById(+this.id()).subscribe({
      next: (data) => this.personaje.set(data),
      error: () => this.error.set('El personaje no existe o hubo un error.')
    });
  }

  volver() {
    this.router.navigate(['/catalogo']);
  }
}