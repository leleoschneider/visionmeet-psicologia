import { Component } from '@angular/core';
import { FiltroSidebarComponent } from '../filtro-sidebar/filtro-sidebar';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'minhas-supervisoes',
  standalone: true, 
  imports: [
    FiltroSidebarComponent,
    CommonModule,
    MatIconModule 
  ],
  templateUrl: './minhas-supervisoes.html',
  styleUrl: './minhas-supervisoes.css'
})
export class MinhasSupervisoesComponent {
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

  counter(i: number) {
    return new Array(i);
  }
}