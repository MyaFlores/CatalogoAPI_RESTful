import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class AdminComponent {
  hayCambios = false;

  alEscribir(event: Event): void {
    const valor = (event.target as HTMLInputElement).value;
    this.hayCambios = valor.trim().length > 0;
  }

  guardarCambios(): void {
    this.hayCambios = false;
  }
}