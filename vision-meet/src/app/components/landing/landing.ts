import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CardLandingComponent } from '../card-landing/card-landing';
import { OFERTAS_DESTAQUE_MOCK } from '../../models/oferta.mock';
import { OfertaComAutor } from '../../models/oferta.model';
import { RouterLink } from '@angular/router';
import { PlanosAssinaturaComponent } from '../planos-assinatura/planos-assinatura';

@Component({
  selector: 'landing',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    CardLandingComponent,
    RouterLink,
    PlanosAssinaturaComponent 
],
  templateUrl: './landing.html',
  styleUrl: './landing.css'
})
export class LandingComponent implements OnInit {

  allOfertas: OfertaComAutor[] = OFERTAS_DESTAQUE_MOCK;
  paginatedOfertas: OfertaComAutor[] = [];
  currentPage = 1;
  itemsPerPage = 3; 
  totalPages = 1;
  pages: number[] = [];

  ngOnInit(): void {
    this.setupPagination();
  }

  setupPagination(): void {
    this.totalPages = Math.ceil(this.allOfertas.length / this.itemsPerPage);
    this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1).slice(0, 6); 
    this.updatePageData();
  }
  
  updatePageData(): void {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedOfertas = this.allOfertas.slice(startIndex, endIndex);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePageData();
    }
  }

  previousPage(): void {
    this.goToPage(this.currentPage - 1);
  }

  nextPage(): void {
    this.goToPage(this.currentPage + 1);
  }
}