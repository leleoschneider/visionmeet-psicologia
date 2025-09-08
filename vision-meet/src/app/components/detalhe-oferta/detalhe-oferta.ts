import { Component } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { HeaderComponent } from '../header/header';

@Component({
  selector: 'detalhe-oferta',
  imports: [
    MatButtonModule,
    MatCardModule,
    HeaderComponent
],
  templateUrl: './detalhe-oferta.html',
  styleUrl: './detalhe-oferta.css'
})
export class DetalheOfertaComponent {

}
