import { Autenticacao } from './../../services/autenticacao/autenticacao';
import { Cadastro, Usuario } from '../../services/cadastro/cadastro';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router'; 

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';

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

  private readonly AuthService = inject(Autenticacao);
  private readonly CadastroService = inject(Cadastro);

  constructor(private router: Router) { }

  async autenticar() {
    if (!this.email || !this.senha) {
      throw new Error("E-mail ou senha não informados");
    }

    try {
      const usuario = await this.AuthService.autenticarLogin(this.email, this.senha);

      if (!usuario) {
        throw new Error("Falha ao autenticar usuário.");
      }

      // 🔥 salva usuário logado no CadastroService
      this.CadastroService.salvarUsuarioLogado(usuario);

      console.log("Usuário logado:", usuario);

      this.router.navigate(['/pagina-ofertas']);
    } catch (erro) {
      console.error("Erro no login:", erro);
    }
  }
}
