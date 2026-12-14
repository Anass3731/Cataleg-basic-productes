import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-menu',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand navbar-light bg-light border-bottom px-3">
      <div class="navbar-nav gap-2">
        <a
          class="nav-link"
          routerLink="/"
          routerLinkActive="activo active"
          [routerLinkActiveOptions]="{ exact: true }"
          >Inicio</a
        >
        <a
          class="nav-link"
          routerLink="/nosaltres"
          routerLinkActive="activo active"
          >Nosotros</a
        >
        <a
          class="nav-link"
          routerLink="/llistaProductes"
          routerLinkActive="activo active"
          >Llista Productos</a
        >
        <a
          class="nav-link"
          routerLink="/formulari"
          routerLinkActive="activo active"
          >Formulari de prova</a
        >
        <a
          class="nav-link"
          routerLink="/login"
          routerLinkActive="activo active"
          >Login</a
        >

        <a
          class="nav-link"
          routerLink="/registre"
          routerLinkActive="activo active"
          >Registre</a
        >
      </div>
    </nav>
  `,
})
export class Menu {}