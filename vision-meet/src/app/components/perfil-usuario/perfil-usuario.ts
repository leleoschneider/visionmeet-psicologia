import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatListModule } from '@angular/material/list';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'perfil-usuario',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressBarModule,
    MatListModule,
  ],
  templateUrl: './perfil-usuario.html',
  styleUrls: ['./perfil-usuario.css'],
})
export class PerfilUsuarioComponent {

  user = {
    nome: 'Leonardo Schneider',
    titulo: 'Supervisor Clínico',
    subtitulo: 'Psicólogo e Supervisor Clínico Especialista em TCC',
    fotoUrl: '', 
    rating: 5,
    grupos: ['Grupos', 'Grupos', 'Grupos', 'Grupos', 'Grupos'],
    sobreMim: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut alias repellat animi mollitia? In repellat ipsum ipsa consectetur necessitatibus, ea perferendis alias voluptate reprehenderit esse, voluptatem illum adipisci, cupiditate eligendi.',
    historicoProfissional: 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia.',
    cursos: [
      {
        titulo: 'Aplicação do Teste HTP',
        instituicao: 'FAIT - Faculdade de Itapeva',
        data: 'Verificação emitida em fev/24/1998',
      },
      {
        titulo: 'Aplicação do Teste HTP',
        instituicao: 'FAIT - Faculdade de Itapeva',
        data: 'Verificação emitida em fev/24/1998',
      },
    ],
    perfilCompleto: 20,
    ultimoLogin: 'há 30 dias',
  };

  
  get stars() {
    return Array(5).fill(0).map((_, i) => i < this.user.rating);
  }
}