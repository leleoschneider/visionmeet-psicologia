import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-tipo-perfil',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule
  ],
  templateUrl: './tipo-perfil.html',
  styleUrls: ['./tipo-perfil.css']
})
export class TipoPerfilComponent {
  // variavel para guardar o perfil selecionado ('psicologo' ou 'supervisor')
  selectedProfile: string | null = null;

  constructor() { }

  /**
   * @param profile
   */
  selectProfile(profile: string) {
    this.selectedProfile = profile;
    console.log('Perfil selecionado:', this.selectedProfile);
  }

  nextStep() {
    if (this.selectedProfile) {
      alert(`Próximo passo para o perfil: ${this.selectedProfile}`);
    }
  }
}