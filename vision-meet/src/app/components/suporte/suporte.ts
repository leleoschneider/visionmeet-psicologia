import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../header/header';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'suporte',
  imports: [
    CommonModule,
    HeaderComponent,
    MatExpansionModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './suporte.html',
  styleUrl: './suporte.css'
})
export class SuporteComponent {
  motivosContato = [
    { value: 'duvida-tecnica', viewValue: 'Dúvida Técnica' },
    { value: 'problema-pagamento', viewValue: 'Problema com Pagamento' },
    { value: 'sugestao', viewValue: 'Sugestão de Melhoria' },
    { value: 'outro', viewValue: 'Outro' },
  ];

  constructor() { }
}
