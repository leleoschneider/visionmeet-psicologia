import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { Cadastro, Usuario } from '../../services/cadastro/cadastro';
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


  async preencherCamposOpcionais(dados: Partial<Usuario>) {
    const usuario = this.userService.getUsuarioTemporario();

    if (!usuario) {
      throw new Error('Usuário temporário não encontrado');
    }

    // Atualiza o objeto temporário com os novos campos
    this.userService.salvarUsuarioTemporario({
      ...usuario,
      ...dados
    });
  }

  async finalizar() {
    const usuario = this.userService.getUsuarioTemporario();

    if (!usuario || !usuario.id) {
      throw new Error('Usuário não encontrado ou sem ID');
    }

    // Agora o temporário já tem os campos preenchidos
    const dadosParaAtualizar: Partial<Usuario> = {
      lnTeoricaPrincipal: usuario.lnTeoricaPrincipal,
      lnTeoricaOpcional: usuario.lnTeoricaOpcional,
      crp: usuario.crp,
      cnpj: usuario.cnpj,
      tempExp: usuario.tempExp,
      faculdade: usuario.faculdade,
      anoForm: usuario.anoForm
    };

    await this.userService.atualizar(usuario.id, dadosParaAtualizar);

    console.log(`Cadastro finalizado com sucesso do psicólogo(a) de CRP: ${usuario.crp || 'não informado'}`);
  }

  async concluirCadastro() {
    await this.preencherCamposOpcionais({
      lnTeoricaPrincipal: this.lnTeoricaPrincipal,
      lnTeoricaOpcional: this.lnTeoricaOpcional,
      crp: this.crp,
      cnpj: this.cnpj,
      tempExp: this.tempExp,
      faculdade: this.faculdade,
      anoForm: this.anoForm
    });
    this.finalizar()
  }

}