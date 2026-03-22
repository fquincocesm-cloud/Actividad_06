import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navmenu_Component } from "./components/navmenu/navmenu";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navmenu_Component],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  protected readonly title = signal('Actividad_06');
}
