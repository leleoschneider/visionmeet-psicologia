import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { CriarOfertaDialogComponent } from '../dialogs/criar-oferta-dialog/criar-oferta-dialog';
import { Oferta } from '../../models/oferta.model'; 

import { FiltroSidebarComponent } from '../filtro-sidebar/filtro-sidebar';
import { CardOfertaComponent } from '../../components/card-oferta/card-oferta';

import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'pagina-ofertas',
  standalone: true,
  imports: [
    CommonModule,
    FiltroSidebarComponent,
    CardOfertaComponent, // <-- Nosso novo componente!
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule
  ], 
  templateUrl: './pagina-ofertas.html',
  styleUrls: ['./pagina-ofertas.css']
})
export class PaginaOfertasComponent {
  private dialog = inject(MatDialog);

  listaDeOfertas: Oferta[] = [
    {
      id: 1,
      titulo: 'Supervisão em Grupo',
      tipo: 'Online',
      crp: 'CRP 000.00000.00',
      dataPublicacao: 'Publicado em maio, 2025',
      descricao: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type',
      tags: ['Psicanálise', 'Grupos', 'Individual'],
      autorNome: 'Juliana Almeida',
      autorAvaliacao: 5
    },
    {
      id: 3,
      titulo: 'Terapia Individual',
      tipo: 'Presencial',
      crp: 'CRP 111.11111.11',
      dataPublicacao: 'Publicado em junho, 2025',
      descricao: 'Descrição da terapia individual. Foco em abordagens cognitivo-comportamentais para o tratamento de ansiedade e depressão, com um plano de tratamento personalizado.',
      tags: ['TCC', 'Individual'],
      autorNome: 'Carlos Pereira',
      autorAvaliacao: 4
    },
    {
      id: 4,
      titulo: 'Terapia Individual',
      tipo: 'Presencial',
      crp: 'CRP 111.11111.11',
      dataPublicacao: 'Publicado em junho, 2025',
      descricao: 'Descrição da terapia individual. Foco em abordagens cognitivo-comportamentais para o tratamento de ansiedade e depressão, com um plano de tratamento personalizado.',
      tags: ['TCC', 'Individual'],
      autorNome: 'Carlos Pereira',
      autorAvaliacao: 1
    },

    {
      id: 5,
      titulo: 'Terapia Individual',
      tipo: 'Presencial',
      crp: 'CRP 111.11111.11',
      dataPublicacao: 'Publicado em junho, 2025',
      descricao: 'Descrição da terapia individual. Foco em abordagens cognitivo-comportamentais para o tratamento de ansiedade e depressão, com um plano de tratamento personalizado.',
      tags: ['TCC', 'Individual'],
      autorNome: 'Carlos Pereira',
      autorAvaliacao: 2
    }

    
  ];

  abrirModalCriarOferta(): void {
       const dialogRef = this.dialog.open(CriarOfertaDialogComponent, {
      width: '800px',       
      maxWidth: '95vw',     
      autoFocus: 'first-tabbable', // foca no primeiro campo do formulário =  começa nele
    });

    dialogRef.afterClosed().subscribe(resultado => {
      if (resultado) {
        console.log('Dados da nova oferta a serem salvos:', resultado);
        // AQUI você chamaria o seu serviço para enviar os dados para a API
        // ex: this.ofertaService.criar(resultado).subscribe(...);
      } else {
        console.log('Criação de oferta foi cancelada.');
      }
    });
  }
}
