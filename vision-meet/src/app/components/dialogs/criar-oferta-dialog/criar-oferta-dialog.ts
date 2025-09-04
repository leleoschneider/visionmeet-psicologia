import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatSliderModule } from '@angular/material/slider';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatIconModule } from '@angular/material/icon';
import { provideNativeDateAdapter } from '@angular/material/core';
import { Cadastro, Usuario, Oferta } from '../../../services/cadastro/cadastro';

@Component({
  selector: 'app-criar-oferta-dialog',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatRadioModule,
    MatSliderModule,
    MatDatepickerModule,
    MatIconModule,
  ],
  templateUrl: './criar-oferta-dialog.html',
  styleUrls: ['./criar-oferta-dialog.css'],
})
export class CriarOfertaDialogComponent {
  ofertaForm: FormGroup;

  abordagensTeoricas: string[] = [
    'TCC',
    'Psicanálise',
    'Humanista',
    'Sistêmica',
    'Outro',
  ];

  private readonly CadastroService = inject(Cadastro);
  private readonly dialogRef = inject(MatDialogRef<CriarOfertaDialogComponent>);
  private readonly fb = inject(FormBuilder);

  constructor() {
    this.ofertaForm = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(5)]],
      descricao: ['', [Validators.required, Validators.minLength(20)]],
      lnTeoricaPrincipal: ['', Validators.required],

      publicoAlvo: this.fb.group({
        recemFormados: [false],
        comExperiencia: [false],
        mudancaDeArea: [false],
        especialistas: [false],
        outros: [false],
      }),

      formatoSupervisao: ['individual', Validators.required],
      participantes: this.fb.group({
        min: [1],
        max: [5],
      }),

      modalidade: this.fb.group({
        online: [false],
        presencial: [false],
        hibrido: [false],
      }),

      localizacao: this.fb.group({
        endereco: [''],
        cidadeEstado: [''],
        cep: [''],
        pontoReferencia: [''],
      }),

      frequencia: this.fb.group({
        semanal: [false],
        quinzenal: [false],
        mensal: [false],
        flexivel: [false],
      }),

      disponibilidade: [null],

      plataformas: this.fb.group({
        teams: [false],
        googleMeet: [false],
        zoom: [false],
      }),

      formasPagamento: this.fb.group({
        pix: [false],
        cartaoCredito: [false],
        mercadoPago: [false],
      }),
    });
  }

  ngOnInit(): void {
    this.setupConditionalLogic();
  }

  // habilitar e desabilitar campos com base em seleções
    private setupConditionalLogic(): void {
    const formatoSupervisao = this.ofertaForm.get('formatoSupervisao');
    const participantes = this.ofertaForm.get('participantes');
    
    // habilita ou desabilita o slider de participantes
    formatoSupervisao?.valueChanges.subscribe(value => {
      value === 'grupo' ? participantes?.enable() : participantes?.disable();
    });
    participantes?.disable(); // começa desabilitado

    // aqui é a parte onde podemos fazer a requisição para uma API que traga os dados de localização - BUSCACEP
    const modalidade = this.ofertaForm.get('modalidade');
    const localizacao = this.ofertaForm.get('localizacao');
    const endereco = localizacao?.get('endereco');
    const cidadeEstado = localizacao?.get('cidadeEstado');
    const cep = localizacao?.get('cep');
    const pontoReferencia = localizacao?.get('pontoReferencia');

    modalidade?.valueChanges.subscribe(values => {
      if (values.presencial || values.hibrido) {
        localizacao?.enable();
        endereco?.setValidators(Validators.required);
        cidadeEstado?.setValidators(Validators.required);
        cep?.setValidators(Validators.required);
        pontoReferencia?.setValidators(Validators.required);
        
      } else {
        localizacao?.disable();
        endereco?.clearValidators();
        cidadeEstado?.clearValidators();
        pontoReferencia
        cep?.clearValidators();
      }
      endereco?.updateValueAndValidity();
      cidadeEstado?.updateValueAndValidity();
    });
    localizacao?.disable(); 

  }

  async onSalvar() {
    if (this.ofertaForm.invalid) return;

    const usuario = this.CadastroService.getUsuarioLogado();
    if (!usuario || !usuario.id) {
      console.error('Usuário não encontrado para vincular oferta.');
      return;
    }

    const dadosForm: Oferta = this.ofertaForm.value;

    try {
      const resp = await this.CadastroService.cadastrarOferta(usuario, dadosForm);
      console.log({ resp });
      this.dialogRef.close(true); // fecha o modal e retorna sucesso
    } catch (erro) {
      console.error('Erro ao criar oferta:', erro);
    }
  }

  onCancelar() {
    this.dialogRef.close(false); // fecha sem salvar
  }
}
