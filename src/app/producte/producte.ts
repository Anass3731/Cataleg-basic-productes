import { Component } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';

@Component({
  selector: 'app-producte',
  imports: [],
  templateUrl: './producte.html',
  styleUrl: './producte.css',
})
export class Producte {
  //atributos
      productes = [
  { id: 1, nom: "Minecraft", preu: 29.99, disponible: true },
  { id: 2, nom: "GTA V", preu: 19.99, disponible: true },
  { id: 3, nom: "FIFA 25", preu: 59.99, disponible: false },
  { id: 4, nom: "The Witcher 3", preu: 39.99, disponible: true },
  { id: 5, nom: "Red Dead Redemption 2", preu: 49.99, disponible: true },
  { id: 6, nom: "Elden Ring", preu: 59.99, disponible: false },
  { id: 7, nom: "Cyberpunk 2077", preu: 44.99, disponible: true },
  { id: 8, nom: "Call of Duty: Modern Warfare", preu: 69.99, disponible: true },
  { id: 9, nom: "God of War", preu: 39.99, disponible: false },
  { id: 10, nom: "Hogwarts Legacy", preu: 49.99, disponible: true },
  { id: 11, nom: "The Last of Us Part II", preu: 39.99, disponible: true },
  { id: 12, nom: "Assassin's Creed Valhalla", preu: 29.99, disponible: false },
  { id: 13, nom: "Resident Evil 4", preu: 49.99, disponible: true },
  { id: 14, nom: "Spider-Man 2", preu: 69.99, disponible: true },
  { id: 15, nom: "Forza Horizon 5", preu: 59.99, disponible: false },
  { id: 16, nom: "Super Mario Odyssey", preu: 49.99, disponible: true },
  { id: 17, nom: "Zelda: Tears of the Kingdom", preu: 59.99, disponible: true },
  { id: 18, nom: "Animal Crossing: New Horizons", preu: 54.99, disponible: false },
  { id: 19, nom: "Pokémon Escarlata", preu: 49.99, disponible: true },
  { id: 20, nom: "Dark Souls III", preu: 39.99, disponible: true },
  { id: 21, nom: "Hades", preu: 24.99, disponible: false },
  { id: 22, nom: "Stardew Valley", preu: 13.99, disponible: true },
  { id: 23, nom: "Hollow Knight", preu: 14.99, disponible: true },
  { id: 24, nom: "God of War Ragnarök", preu: 59.99, disponible: false },
  { id: 25, nom: "Final Fantasy XVI", preu: 69.99, disponible: true },
  { id: 26, nom: "Resident Evil Village", preu: 34.99, disponible: true },
  { id: 27, nom: "The Sims 4", preu: 0, disponible: true },
  { id: 28, nom: "Overwatch 2", preu: 0, disponible: false },
  { id: 29, nom: "Rocket League", preu: 0, disponible: true },
  { id: 30, nom: "League of Legends", preu: 0, disponible: true },
];


  id: number = 0;
  tabla: string = '';

  constructor(private activatedRoute: ActivatedRoute) {
    // <-- injectem aquest paràmetre
    // esperem que ens passin el paràmetre, això ho fem amb el subscribe
    this.activatedRoute.paramMap.subscribe((parametros: ParamMap) => {
      // recollim el paràmetre gràcies a parametro.get. Afegim un signe ! per assegurar a parseInt() que no serà un null o ni undefined
      this.id = parseInt(parametros.get('id')!); // recollim el número que fa de paràmetre
      console.log("id del producto: "+ this.id);
      const producteId = this.productes.find((producte) => producte.id === this.id);
      console.log(producteId);
    });
    
  }
  
}