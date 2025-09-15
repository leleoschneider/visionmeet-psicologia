import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Oferta } from '../../models/oferta.model'; 

@Component({
  selector: 'app-card-oferta',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './card-oferta.html',
  styleUrls: ['./card-oferta.css']
})
export class CardOfertaComponent {
  // @Input() permite que este componente receba os dados da oferta do componente pai
  @Input({ required: true }) oferta!: Oferta;

  getEstrelas(avaliacao: number): number[] {
    return Array(5).fill(0).map((_, i) => i < avaliacao ? 1 : 0); 
  }
}