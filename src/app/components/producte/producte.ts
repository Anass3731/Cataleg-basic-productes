import { Component } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { Catalegservice } from '../../services/catalegservice';

@Component({
  selector: 'app-producte',
  imports: [],
  templateUrl: './producte.html',
  styleUrl: './producte.css',
})
export class Producte {
  id: number = 0;
  tabla: string = '';
  
  
  
 
  producteTrobat: any;



  constructor(private activatedRoute: ActivatedRoute,
              private catalegservice:Catalegservice
  ) {
    // <-- injectem aquest paràmetre
    // esperem que ens passin el paràmetre, això ho fem amb el subscribe
    this.activatedRoute.paramMap.subscribe((parametros: ParamMap) => {
      // recollim el paràmetre gràcies a parametro.get. Afegim un signe ! per assegurar a parseInt() que no serà un null o ni undefined
      this.id = parseInt(parametros.get('id')!); // recollim el número que fa de paràmetre
      console.log("id del producto: "+ this.id);
      //const producteId = this.productes.find((producte) => producte.id === this.id);
      //console.log(producteId);
      this.producteTrobat = this.catalegservice.getProducteById(this.id);
    });
    
  }

  
}