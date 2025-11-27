import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FiltroSidebarComponent } from '../filtro-sidebar/filtro-sidebar';
import { CardSupervisaoComponent } from '../../components/card-supervisao/card-supervisao';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { FiltroDialogComponent } from '../dialogs/filtro-dialog/filtro-dialog';

@Component({
  selector: 'app-minhas-supervisoes',
  standalone: true, 
  imports: [
    CommonModule,
    FiltroSidebarComponent,
    CardSupervisaoComponent, 
    MatIconModule,
    MatDialogModule
  ],
  templateUrl: './minhas-supervisoes.html',
  styleUrls: ['./minhas-supervisoes.css']
})
export class MinhasSupervisoesComponent {
  private dialog = inject(MatDialog);

  abrirModalFiltro(): void {
    const dialogRef = this.dialog.open(FiltroDialogComponent, {
      width: '80vw',
      maxWidth: '500px',
      panelClass: 'filtro-dialog-container',
      autoFocus: false,
    });

    dialogRef.afterClosed().subscribe(resultado => {
      if (resultado && resultado.aplicou) {
        console.log('Filtros aplicados!', resultado);
      } else {
        console.log('O modal de filtro foi cancelado.');
      }
    });
  }

  supervisoes = [
    {
      foto: '/assets/images/homem-sorrindo.png',
      estrelas: 5,
      nome: 'Renato Presoto',
      cargo: 'Supervisor',
      crp: '99/9999',
      titulo: 'Supervisão em Grupo',
      subtitulo: 'Online e Híbrido',
      situacao: 'Inscrito',
      participantes: [
        { foto: '/assets/images/psicologo.png', nome: 'Você' },
        { foto: '/assets/images/mulher-sorrindo.png', nome: 'Ana' },
        { foto: '/assets/images/sofa-vazio.png', nome: 'Vazio' },
        { foto: '/assets/images/sofa-vazio.png', nome: 'Vazio' },
        { foto: '/assets/images/sofa-vazio.png', nome: 'Vazio' }
      ],
      frequencia: 'Semanal',
      data: '25/12/2025',
      horario: 'Entre às 9:00h e 17:00h'
    },
    {
      foto: '/assets/images/mulher-sorrindo.png',
      estrelas: 4, 
      nome: 'Maria Souza',
      cargo: 'Supervisora',
      crp: '88/8888',
      titulo: 'Supervisão Individual',
      subtitulo: 'Presencial',
      situacao: 'Disponível',
      participantes: [
        { foto: '/assets/images/psicologo.png', nome: 'Você' },
        { foto: '/assets/images/sofa-vazio.png', nome: 'Vazio' },
        { foto: '/assets/images/sofa-vazio.png', nome: 'Vazio' }
      ],
      frequencia: 'Mensal',
      data: '10/01/2026',
      horario: '14:00h'
    },
    {
      foto: '/assets/images/mulher-sorrindo.png',
      estrelas: 4,
      nome: 'Maria Souza',
      cargo: 'Supervisora',
      crp: '88/8888',
      titulo: 'Supervisão Individual',
      subtitulo: 'Presencial',
      situacao: 'Disponível',
      participantes: [
        { foto: '/assets/images/psicologo.png', nome: 'Você' },
        { foto: '/assets/images/sofa-vazio.png', nome: 'Vazio' },
        { foto: '/assets/images/sofa-vazio.png', nome: 'Vazio' },
        { foto: '/assets/images/sofa-vazio.png', nome: 'Vazio' }
      ],
      frequencia: 'Mensal',
      data: '10/01/2026',
      horario: '14:00h'
    }
  ];
}