import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';

@Component({
  selector: 'app-formulari',
  imports: [ReactiveFormsModule],
  templateUrl: './formulari.html',
  styleUrl: './formulari.css',
})
export class Formulari {
  formGeneric:FormGroup = new FormGroup(
    {
    nom: new FormControl('',[
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(50),
      Validators.pattern(/^[a-zA-ZáàéèíóòúÁÀÉÈÍÓÒÚüÜñÑçÇ ]+$/)]
    ),
    edat: new FormControl('',[
        Validators.required,
        Validators.min(18),
        Validators.max(99),
       // Validators.pattern(/^\d+$/) //no funciona correctament
    ]),
    email: new FormControl('',[
      Validators.required,
      Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]),
    data: new FormControl('',[
      Validators.required,
      Validators.pattern(/^((\d{4})-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[01]))$/),
    ]),});

  validateForm() {
    // if(this.formGeneric.invalid) {
    //     alert("Hi ha camps erronis. Compra'ls")
    // }
    alert("Hola, has entrat!!!")
  }

  comprova(event: Event): void {

  const input = event.target as HTMLInputElement;//agafem  l'input de l'event i el convertim a HTMLInputElement

  input.value = input.value.replace(/[^0-9]/g, '');//ens centrem en el valor escrit i eliminem tot el que no sigui un número

  this.formGeneric.get('edat')?.setValue(input.value);//forcem l'escriptura del camp

  }
}
