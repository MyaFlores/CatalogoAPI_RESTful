import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Personaje, RespuestaApi } from '../interfaces/personaje.interface';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private http = inject(HttpClient);
  private url = 'https://rickandmortyapi.com/api/character-invalido';

  getAll(pagina: number = 1): Observable<RespuestaApi> {
    return this.http.get<RespuestaApi>(`${this.url}?page=${pagina}`).pipe(
      catchError(err => {
        console.error('Error en la peticion:', err);
        return throwError(() => new Error('No se puede ontener la infomacion de la API'));
      })
    );
  }

  getById(id: number): Observable<Personaje>{
    return this.http.get<Personaje>(`${this.url}/${id}`);
  }
}

