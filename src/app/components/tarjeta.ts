import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Personaje } from '../interfaces/personaje.interface';

@Component({
  selector: 'app-tarjeta',
  imports: [RouterLink],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css',
})
export class TarjetaComponent {
  personaje = input.required<Personaje>();
}