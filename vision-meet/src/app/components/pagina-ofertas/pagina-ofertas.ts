import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CriarOfertaDialogComponent } from '../dialogs/criar-oferta-dialog/criar-oferta-dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'pagina-ofertas',
  standalone: true,
  imports: [MatButtonModule], 
  templateUrl: './pagina-ofertas.html',
  styleUrls: ['./pagina-ofertas.css']
    

  
})
export class PaginaOfertasComponent {
  private dialog = inject(MatDialog);

  abrirModalCriarOferta(): void {
    const dialogRef = this.dialog.open(CriarOfertaDialogComponent, {
      width: '800px',       
      maxWidth: '95vw',     
      autoFocus: 'first-tabbable', // foca no primeiro campo do formulário =  começa nele
    });

    dialogRef.afterClosed().subscribe(resultado => {
      if (resultado) {
        console.log('Dados da nova oferta a serem salvos:', resultado);
        // AQUI você chamaria o seu serviço para enviar os dados para a API
        // ex: this.ofertaService.criar(resultado).subscribe(...);
      } else {
        console.log('Criação de oferta foi cancelada.');
      }
    });
  }
}