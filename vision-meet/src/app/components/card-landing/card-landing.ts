import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { OfertaComAutor } from '../../models/oferta.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'card-landing',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, RouterLink],
  templateUrl: './card-landing.html',
  styleUrls: ['./card-landing.css']
})
export class CardLandingComponent {
  @Input({ required: true }) oferta!: OfertaComAutor;
}