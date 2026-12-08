import { Component, OnInit, TemplateRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgbModal, NgbPaginationModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../services/api';
import { Personaje } from '../interfaces/personaje.interface';
import { listaAnimacion, tarjetaSalidaAnimacion } from '../animations/lista.animation';

@Component({
  selector: 'app-lista',
  imports: [RouterLink, NgbPaginationModule, NgbTooltipModule],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
  animations: [listaAnimacion, tarjetaSalidaAnimacion],
})
export class ListaComponent implements OnInit {
  private apiService = inject(ApiService);
  private modalService = inject(NgbModal);

  personajes = signal<Personaje[]>([]);
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  paginaActual = 1;
  totalPersonajes = 0;
  personajeAEliminar = signal<Personaje | null>(null);

  ngOnInit(): void {
    this.cargarPersonajes(this.paginaActual);
  }

  cargarPersonajes(pagina: number = 1): void {
    this.paginaActual = pagina;
    this.cargando.set(true);
    this.error.set(null);

    this.apiService.getAll(pagina).subscribe({
      next: (data) => {
        this.personajes.set(data.results);
        this.totalPersonajes = data.info.count;
        this.cargando.set(false);
      },
      error: (err: Error) => {
        this.error.set(err?.message || 'No se pudo obtener la información de la API');
        this.cargando.set(false);
      },
    });
  }

  confirmarQuitar(personaje: Personaje, contenido: TemplateRef<unknown>): void {
    this.personajeAEliminar.set(personaje);
    this.modalService.open(contenido, { centered: true }).result.then(
      (confirmado) => {
        if (confirmado) {
          this.quitarPersonaje(personaje.id);
        }
      },
      () => {}
    );
  }

  quitarPersonaje(id: number): void {
    this.personajes.update((actuales) => actuales.filter((p) => p.id !== id));
  }
}