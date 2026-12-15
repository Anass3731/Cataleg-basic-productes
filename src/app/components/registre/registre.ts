import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';

@Component({
  selector: 'app-registre',
  imports: [ReactiveFormsModule],
  templateUrl: './registre.html',
  styleUrl: './registre.css',
})
export class Registre {
  resultat: string = '';

  formRegistre: FormGroup = new FormGroup({
    nomUsuari: new FormControl('', [
      Validators.required,
      Validators.minLength(4),
      Validators.maxLength(20),
      Validators.pattern(/^[a-zA-Z0-9_]+$/),
    ]),
    contrasenya: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
      Validators.maxLength(30),
      Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d).+$/),
    ]),
    repetirContrasenya: new FormControl('', [Validators.required]),
    email: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ]),
    dni: new FormControl('', [
      Validators.required,
      Validators.minLength(9),
      Validators.maxLength(9),
      Validators.pattern(/^[0-9]{8}[A-Za-z]$/),
    ]),
    dataNaixement: new FormControl('', [
      Validators.required,
      Validators.pattern(/^((\d{4})-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[01]))$/),
      this.validateDate()
    ]),
  });

  contrasenyesIguals(): boolean {
    const pass = this.formRegistre.get('contrasenya')?.value;
    const repass = this.formRegistre.get('repetirContrasenya')?.value;
    return pass === repass;
  }

  validateDate() : ValidatorFn {

    return (control: AbstractControl): ValidationErrors | null => {

    let fecha = new Date(control.value);

    if(fecha  > new Date()){
        return { dataInvalida: true };
    }
    
    if(fecha.getFullYear()<1900){
        return { dataInvalida: true };
    }
      



      return null;

      
    }

  }







  validateForm() {
    this.formRegistre.markAllAsTouched();

    if (this.formRegistre.valid && this.contrasenyesIguals()) {
      this.resultat = 'Tot correcte. Gràcies';
    } else {
      this.resultat = 'Tens camps erronis';
    }
  }
}