import { Component } from "@angular/core";
import { ListaComponent } from "./components/lista";

@Component({
  selector: 'app-root',
  imports: [ListaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}