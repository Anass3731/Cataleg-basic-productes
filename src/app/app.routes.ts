import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { LlistaProductes } from './components/llistaProductes/llistaProductes';
import { Pagina404 } from './components/pagina404/pagina404';
import { Nosaltres } from './components/nosaltres/nosaltres';
import { Producte } from './components/producte/producte';
import { Formulari } from './components/formulari/formulari';


export const routes: Routes = [
 
  { path: '', component: Inicio }, 
 
  { path: 'llistaProductes', component: LlistaProductes},

  { path: 'nosaltres', component: Nosaltres}, 

  { path: 'producte/:id', component: Producte},

  { path: 'formulari', component: Formulari}, 
 
  { path: '**', component: Pagina404 } 
];