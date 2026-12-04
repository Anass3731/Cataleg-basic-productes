import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Catalegservice } from '../../services/catalegservice';

@Component({
  selector: 'app-llista-productes',
  imports: [RouterLink],
  templateUrl: './llistaProductes.html',
  styleUrl: './llistaProductes.css',
})

export   class LlistaProductes {
  productes:Array<any> = [];

  constructor(private router:Router, private catalegservice:Catalegservice){
    this.productes = this.catalegservice.getCataleg();
  }
  
}