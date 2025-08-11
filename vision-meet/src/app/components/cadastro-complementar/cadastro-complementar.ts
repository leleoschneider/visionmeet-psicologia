import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon'; 
import { RouterLink } from '@angular/router';
import { Cadastro } from '../../services/cadastro/cadastro';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-cadastro-complementar',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    FormsModule
  ],
  templateUrl: './cadastro-complementar.html',
  styleUrls: ['./cadastro-complementar.css']
})
export class CadastroComplementarComponent {
  //  logica do formulario aqui

  lnTeoricaPrincipal: string = '';
  lnTeoricaOpcional: string = '';
  crp: string = '';
  cnpj: string = '';
  tempExp: string = '';
  faculdade: string = '';
  anoForm: string = '';
  private readonly userService = inject(Cadastro);
  

  async finalizar(){

    let usuario = await this.userService.getUsuarioTemporario()
    const dadosForm = {
      lnTeoricaPrincipal: this.lnTeoricaPrincipal,
      lnTeoricaOpcional: this.lnTeoricaOpcional,
      crp: this.crp,
      cnpj: this.cnpj,
      tempExp: this.tempExp,
      faculdade: this.faculdade,
      anoForm: this.anoForm
    };
    let user;
    user = dadosForm;
    const fim = await this.userService.inserir(user)
    
    console.log`Cadastro Finalizado com sucesso do psicologo(a) de CRP: ${user.crp}`;
    
  }

}

