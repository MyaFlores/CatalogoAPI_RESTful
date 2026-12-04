import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin',
  imports: [FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class AdminComponent {
  hayCambios = false;

  // Se activa cuando el usuario escribe
  alEscribir() {
    this.hayCambios = true;
  }
}