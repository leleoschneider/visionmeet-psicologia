import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker'; 
import { MatNativeDateModule } from '@angular/material/core';      
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cadastro-inicial',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule, 
    MatNativeDateModule ,
    RouterLink
  ],
  templateUrl: './cadastro-inicial.html',
  styleUrls: ['./cadastro-inicial.css']
})
export class CadastroInicialComponent {
  // nenhuma lógica de formulário ainda feita
}