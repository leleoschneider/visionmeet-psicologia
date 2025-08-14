import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-filtro-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule, 
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatIconModule,
    MatCheckboxModule,
    MatButtonToggleModule,
    MatButtonModule,
  ],
  templateUrl: './filtro-sidebar.html',
  styleUrls: ['./filtro-sidebar.css'] 
})
export class FiltroSidebarComponent {

  publicacaoSelecionada: string = '';
  especialidadeSelecionada: string = '';
  valorMin: number | null = null;
  valorMax: number | null = null;
  avaliacao: number = 0; // 0 a 5 estrelas

  categorias = [
    { nome: 'Grupos', selecionado: false },
    { nome: 'Supervisão', selecionado: false },
    { nome: 'Testes Psicológicos', selecionado: false },
    { nome: 'Psicanálise', selecionado: false },
    { nome: 'Gestalt Terapia', selecionado: false },
  ];

  modalidade: string = ''; 

  
  publicacoes = ['Artigo', 'Curso', 'Supervisão'];
  especialidades = ['TCC', 'Psicanálise', 'Gestalt', 'Humanista'];

  constructor() { }

  
  setAvaliacao(novaAvaliacao: number): void {
    if (this.avaliacao === novaAvaliacao) {
      this.avaliacao = 0;
    } else {
      this.avaliacao = novaAvaliacao;
    }
  }

  salvarFiltros(): void {
    const filtrosAplicados = {
      publicacao: this.publicacaoSelecionada,
      especialidade: this.especialidadeSelecionada,
      valor: {
        min: this.valorMin,
        max: this.valorMax,
      },
      avaliacao: this.avaliacao,
      categorias: this.categorias.filter(c => c.selecionado).map(c => c.nome),
      modalidade: this.modalidade
    };

    console.log('Filtros a serem salvos:', filtrosAplicados);
    // logica filtros
  }
}