import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Cadastro, Usuario } from '../../services/cadastro/cadastro';
import { inject } from '@angular/core';
import bcrypt from 'bcryptjs';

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
        MatNativeDateModule,
        RouterLink
    ],
    templateUrl: './cadastro-inicial.html',
    styleUrls: ['./cadastro-inicial.css']
})
export class CadastroInicialComponent {
  cadastroForm!: FormGroup;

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

    constructor(
        private router: Router
    ) { }

    async cadastrar() {
        const dadosForm: Partial<Usuario> = {
            email: this.email,
            nome: this.nome,
            cpf: this.cpf,
            dtnsc: this.dtnsc,
            genero: this.genero,
            senha: bcrypt.hashSync(this.senha, 10),
            telefone: this.telefone,
            conheceu: this.conheceu
        };

        try {
            const resp = await this.userService.inserir(dadosForm);
            console.log({ resp });
            console.log(`Campos iniciais de ${this.nome} foram cadastrados com sucesso`);
            this.router.navigate(['/cadastro-complementar'])
        } catch (erro) {
            console.error('Erro ao cadastrar usuário:', erro);
        }
    }

    // nenhuma lógica de formulário ainda feita
}
