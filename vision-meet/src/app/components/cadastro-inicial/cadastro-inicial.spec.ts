import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { Router } from '@angular/router';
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
    MatNativeDateModule
  ],
  templateUrl: './cadastro-inicial.html',
  styleUrls: ['./cadastro-inicial.css']
})
export class CadastroInicialComponent {
  cadastroForm: FormGroup;
  private readonly userService = inject(Cadastro);

  constructor(private fb: FormBuilder, private router: Router) {
    this.cadastroForm = this.fb.group({
      nome: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern(/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/)
      ]],
      cpf: ['', [
        Validators.required,
        Validators.pattern(/^\d{11}$/)
      ]],
      nascimento: ['', Validators.required],
      telefone: ['', [
        Validators.required,
        Validators.pattern(/^\d{10,11}$/)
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

  confirmarSenhas = (group: FormGroup) => {
    const senha = group.get('senha')?.value;
    const confirm = group.get('confirmacaoSenha')?.value;
    return senha === confirm ? null : { senhasNaoConferem: true };
  };

  async onSubmit() {
    if (this.cadastroForm.valid) {
      const dadosForm: Partial<Usuario> = {
        email: this.cadastroForm.value.email,
        nome: this.cadastroForm.value.nome,
        cpf: this.cadastroForm.value.cpf,
        dtnsc: this.cadastroForm.value.nascimento,
        genero: this.cadastroForm.value.genero,
        senha: bcrypt.hashSync(this.cadastroForm.value.senha, 10),
        telefone: this.cadastroForm.value.telefone,
        conheceu: this.cadastroForm.value.comoConheceu
      };

      try {
        const resp = await this.userService.inserir(dadosForm);
        console.log({ resp });
        console.log(`Campos iniciais de ${dadosForm.nome} foram cadastrados com sucesso`);
        this.router.navigate(['/cadastro-complementar']);
      } catch (erro) {
        console.error('Erro ao cadastrar usuário:', erro);
      }
    } else {
      this.cadastroForm.markAllAsTouched();
    }
  }
}
