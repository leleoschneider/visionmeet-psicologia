import { Autenticacao } from './../../services/autenticacao/autenticacao';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router'; 

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { Usuario } from '../../services/cadastro/cadastro';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    FormsModule
],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  senha: string = '';
  email: string = '';

  hide = true;

  private readonly AuthService = inject(Autenticacao)

  constructor() { }

  async autenticar(){

    const dadosForm: Partial<Usuario> = {
      email:this.email,
      senha: this.senha
    }

    if(!dadosForm.email || !dadosForm.senha){
      throw new Error("email nao encontrado");
    }
    const resp = await this.AuthService.autenticarLogin(dadosForm.email, dadosForm.senha)
    console.log(resp)
  }
}