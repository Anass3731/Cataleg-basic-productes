import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  formLogin: FormGroup = new FormGroup({
    nomUsuari: new FormControl('', [Validators.required]),
    contrasenya: new FormControl('', [Validators.required]),
  });

  validateForm() {
    if (this.formLogin.invalid) {
      this.formLogin.markAllAsTouched();
      return;
    }

    alert('Hola, has entrat!!!');
  }
}