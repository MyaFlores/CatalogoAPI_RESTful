import { Component, input } from "@angular/core";
import { Personaje } from '../interfaces/personaje.interface';
import { CommonModule } from "@angular/common";

@Component({
  selector: 'app-tarjeta',
  imports: [CommonModule],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css'
})

export class TarjetaComponent{
  personaje = input.required<Personaje>();
}