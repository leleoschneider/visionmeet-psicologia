import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // <-- Importante para as rotas filhas
import { HeaderComponent } from '../../components/header/header'; // Ajuste o caminho
import { FooterComponent } from '../../components/footer/footer'; // Ajuste o caminho

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    RouterOutlet, 
    HeaderComponent,
    FooterComponent
  ],
  templateUrl: './main-layout.html',
  styleUrls: ['./main-layout.css']
})
export class MainLayoutComponent { }