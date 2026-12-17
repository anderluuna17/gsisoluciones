import { Component, inject, signal } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { ContactSection } from './components/contact-section/contact-section';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, ContactSection],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('gsisoluciones');

  constructor() {
    // Deja espacio para el navbar fijo al saltar a una sección (ej. /store#paquetes)
    inject(ViewportScroller).setOffset([0, 110]);
  }
}
