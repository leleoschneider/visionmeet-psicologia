import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { Router, RouterLink } from '@angular/router';
import { Cadastro, Usuario } from '../../services/cadastro/cadastro';
import bcrypt from 'bcryptjs';

@Component({
  selector: 'app-cadastro-inicial',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    RouterLink
  ],
  templateUrl: './cadastro-inicial.html',
  styleUrls: ['./cadastro-inicial.css']
})
export class CadastroInicialComponent {
  cadastroForm: FormGroup;
  // Mantive propriedades antigas caso queira usar diretamente (opcionais)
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

  constructor(private fb: FormBuilder, private router: Router) {
    this.cadastroForm = this.fb.group({
      nome: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern(/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/) // apenas letras e espaços (acentos)
      ]],
      cpf: ['', [
        Validators.required,
        Validators.pattern(/^\d{11}$/) // 11 números
      ]],
      nascimento: ['', Validators.required],
      telefone: ['', [
        Validators.required,
        Validators.pattern(/^\d{10,11}$/) // 10 ou 11 números
      ]],
      genero: ['', Validators.required],
      email: ['', [
        Validators.required,
        Validators.email
      ]],
      senha: ['', [
        Validators.required,
        Validators.minLength(6)
      ]],
      confirmacaoSenha: ['', Validators.required],
      comoConheceu: ['', Validators.required]
    }, { validators: this.confirmarSenhas });
  }

  // validador customizado para conferir senhas
  confirmarSenhas = (group: FormGroup) => {
    const senha = group.get('senha')?.value;
    const confirm = group.get('confirmacaoSenha')?.value;
    return senha === confirm ? null : { senhasNaoConferem: true };
  };

  // Mantive o método com o nome antigo (cadastrar) para facilitar troca no template se necessário
  async cadastrar() {
    if (this.cadastroForm.invalid) {
      this.cadastroForm.markAllAsTouched();
      return;
    }

    // pega valores do form reativo
    const v = this.cadastroForm.value;

    const dadosForm: Partial<Usuario> = {
      email: v.email,
      nome: v.nome,
      cpf: v.cpf,
      dtnsc: v.nascimento,
      genero: v.genero,
      senha: bcrypt.hashSync(v.senha, 10),
      telefone: v.telefone,
      conheceu: v.comoConheceu
    };

    try {
      const resp = await this.userService.inserir(dadosForm);
      console.log({ resp });
      console.log(`Campos iniciais de ${v.nome} foram cadastrados com sucesso`);
      this.router.navigate(['/cadastro-complementar']);
    } catch (erro) {
      console.error('Erro ao cadastrar usuário:', erro);
    }
  }
}
