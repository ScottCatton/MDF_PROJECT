import { Component } from '@angular/core';
import {
  FormGroup,
  FormControl,
  FormBuilder,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-mdf',
  standalone: false,
  templateUrl: './mdf.html',
  styleUrl: './mdf.css',
})
export class Mdf {
  form = new FormGroup({
    email: new FormControl(''),
    password: new FormControl(''),
    age: new FormControl(''),
    gender: new FormControl(''),
  });
  constructor(fb: FormBuilder) {
    this.form = fb.group({
      email: [
        '',
        [Validators.email, Validators.required, Validators.minLength(5)],
      ],
      password: ['', [Validators.required, Validators.minLength(5)]],
      age: ['', [Validators.required, Validators.min(5), Validators.max(114)]],
      gender: ['', [Validators.required]],
    });
  }
  get email() {
    return this.form.get('email');
  }

  get password() {
    return this.form.get('password');
  }
  get age() {
    return this.form.get('age');
  }
  get gender() {
    return this.form.get('gender');
  }

  onSubmit() {
    if (this.form.valid) {
      console.log(this.form.value);
    }
  }
}
