import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { LlistaProductes } from './components/llistaProductes/llistaProductes';
import { Pagina404 } from './components/pagina404/pagina404';
import { Nosaltres } from './components/nosaltres/nosaltres';
import { Producte } from './components/producte/producte';
import { Formulari } from './components/formulari/formulari';
import { Login } from './components/login/login';
import { Registre } from './components/registre/registre';


export const routes: Routes = [
 
  { path: '', component: Inicio }, 
 
  { path: 'llistaProductes', component: LlistaProductes},

  { path: 'nosaltres', component: Nosaltres}, 

  { path: 'producte/:id', component: Producte},

  { path: 'formulari', component: Formulari}, 

  { path: 'login', component: Login },

  { path: 'registre', component: Registre },
 
  { path: '**', component: Pagina404 } 
];