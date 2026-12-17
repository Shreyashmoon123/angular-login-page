import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule,FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  email: string = '';
  password: string ='';
  showPassword: boolean= false;
  rememberMe: boolean= false;

  login(){
    if(!this.email || !this.password){
      alert('Please email and password');
      return;
    }
    alert('Login Successful');
  }
}
