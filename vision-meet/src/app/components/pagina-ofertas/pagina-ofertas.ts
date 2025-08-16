import { Component } from '@angular/core';
import { FiltroSidebarComponent } from "../filtro-sidebar/filtro-sidebar";


@Component({
  selector: 'app-pagina-ofertas',
  templateUrl: './pagina-ofertas.html',
  styleUrls: ['./pagina-ofertas.css'],
  imports: [
    FiltroSidebarComponent,
    
    ]
})
export class PaginaOfertasComponent {
}
  