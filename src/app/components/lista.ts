import { Component, OnInit, inject, signal } from "@angular/core";
import { ApiService } from '../services/api';
import { Personaje } from '../interfaces/personaje.interface';
import { TarjetaComponent } from '../components/tarjeta';

@Component({
  selector: 'app-lista',
  imports: [TarjetaComponent],
  templateUrl:'./lista.html',
  styleUrl: './lista.css'
})

export class ListaComponent implements OnInit {
  private apiService = inject(ApiService); 

  personajes = signal<Personaje[]>([]);
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.cargarPersonajes();
  }

  cargarPersonajes(){
    this.cargando.set(true);
    this.error.set(null);

    this.apiService.getAll().subscribe({
      next: (data) => {
        this.personajes.set(data.results);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(err.results);
        this.cargando.set(false);
      }
    });
  }
}