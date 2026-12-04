import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './components/menu/menu';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu],
  template: `
    <app-menu />
    <main class="container my-4">
      <h1 class="mb-4">Botiga tecnològica</h1>
      <router-outlet />
    </main>
  `,
})
export class App {}