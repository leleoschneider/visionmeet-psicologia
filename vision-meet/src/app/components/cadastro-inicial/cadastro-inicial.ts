import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { Router } from '@angular/router';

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

  constructor(private fb: FormBuilder, private router: Router) {
    this.cadastroForm = this.fb.group({
      nome: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern(/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/) // apenas letras e espaços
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

  confirmarSenhas = (group: FormGroup) => {
    const senha = group.get('senha')?.value;
    const confirm = group.get('confirmacaoSenha')?.value;
    return senha === confirm ? null : { senhasNaoConferem: true };
  };

  onSubmit() {
    if (this.cadastroForm.valid) {
      // aqui você faz o que precisar com os dados e navega
      this.router.navigate(['/cadastro-complementar']);
    } else {
      // força exibição dos erros só após tentar submeter
      this.cadastroForm.markAllAsTouched();
    }
  }
}
