import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { TermosDialogComponent } from '../dialogs/termos-dialog/termos-dialog'; 
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Cadastro, Usuario } from '../../services/cadastro/cadastro';

@Component({
  selector: 'app-cadastro-complementar',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule
  ],
  templateUrl: './cadastro-complementar.html',
  styleUrls: ['./cadastro-complementar.css']
})
export class CadastroComplementarComponent {
  lnTeoricaPrincipal: string = '';
  lnTeoricaOpcional: string = '';
  crp: string = '';
  cnpj: string = '';
  tempExp: string = '';
  faculdade: string = '';
  anoForm: string = '';
  termosAceitos: boolean = false;

  private readonly userService = inject(Cadastro);
  private readonly dialog = inject(MatDialog);

  abrirModalTermos(event: Event): void {
    event.preventDefault(); 
    
    this.dialog.open(TermosDialogComponent, {
      width: '600px',
      maxHeight: '80vh',
      autoFocus: 'dialog',
      panelClass: 'termos-dialog-container'
    });
  }

  async preencherCamposOpcionais(dados: Partial<Usuario>) {
    const usuario = this.userService.getUsuarioTemporario();
    if (!usuario) {
      throw new Error('Usuário temporário não encontrado');
    }
    this.userService.salvarUsuarioTemporario({ ...usuario, ...dados });
  }

  async finalizar() {
    const usuario = this.userService.getUsuarioTemporario();
    if (!usuario || !usuario.id) {
      throw new Error('Usuário não encontrado ou sem ID');
    }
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
    this.finalizar();
  }
}