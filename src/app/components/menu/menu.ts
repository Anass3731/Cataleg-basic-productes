import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
 
@Component({
  selector: 'app-menu',
  imports: [ RouterLink, RouterLinkActive],
  template: `
    <header>
      <nav class="nav nav-pills flex-column flex-sm-row">
        <a class="flex-sm-fill text-sm-center nav-link active" aria-current="page"  routerLink="/" routerLinkActive="activo"
           [routerLinkActiveOptions]="{ exact: true }">Inicio</a>
        <a class="flex-sm-fill text-sm-center nav-link" routerLink="/nosaltres" routerLinkActive="activo">Nosotros</a>
        <a class="flex-sm-fill text-sm-center nav-link" routerLink="/llistaProductes" routerLinkActive="activo">Llista Productos</a>
      </nav>
    </header>
 
  `,
})
export class Menu {}