import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker'; 
import { MatNativeDateModule } from '@angular/material/core';      
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Cadastro } from '../../services/cadastro/cadastro';

@Component({
  selector: 'app-cadastro-inicial',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule, 
    MatNativeDateModule ,
    RouterLink
  ],
  templateUrl: './cadastro-inicial.html',
  styleUrls: ['./cadastro-inicial.css']
})
export class CadastroInicialComponent {

  nome: string = '';
  email: string = '';
  cpf: string = '';
  dtnsc: string = '';
  genero: string = '';
  senha: string = '';
  confSenha: string = '';
  telefone: string = '';
  conheceu: string = 'Rede Sociais';
  usuario: any = undefined;
  private readonly userService = inject(Cadastro);

  constructor() { 
  }
  
  async cadastrar(){
    const dadosForm = {
      nome: this.nome,
      cpf: this.cpf,
      dtnsc: this.dtnsc,
      genero: this.genero,
      senha: this.senha,
      telefone: this.telefone,
      conheceu: this.conheceu
    };
    let usuario;
    usuario = dadosForm;
    const resp = await this.userService.inserir(usuario);
    const save = await this.userService.salvarUsuarioTemporario(usuario);
    console.log`Campos iniciais de ${usuario.nome} foram cadastrados com sucesso`;
    
  }


  // nenhuma lógica de formulário ainda feita
}