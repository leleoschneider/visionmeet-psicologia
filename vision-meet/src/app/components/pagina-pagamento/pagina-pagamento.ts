import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { Clipboard } from '@angular/cdk/clipboard';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pagina-pagamento',
  standalone: true,
  imports: [
    CommonModule,
    MatTabsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatProgressSpinnerModule,
    RouterLink
],
  templateUrl: './pagina-pagamento.html',
  styleUrls: ['./pagina-pagamento.css'],
})
export class PaginaPagamentoComponent {
  private clipboard = inject(Clipboard);

  pedido = {
    item: 'Plano de Supervisão Profissional',
    preco: 99.90,
  };

  pixCode = '00020126360014br.gov.bcb.pix0114+55119999999995204000053039865802BR5925JaneDoe6009SAOPAULO62070503***6304E2B1';
  
  copyButtonText = 'Copiar Código PIX';
  isCopiado = false;
  
  isLoading = false;

  copiarCodigoPix() {
    this.clipboard.copy(this.pixCode);
    this.copyButtonText = 'Copiado!';
    this.isCopiado = true;
    setTimeout(() => {
      this.copyButtonText = 'Copiar Código PIX';
      this.isCopiado = false;
    }, 2000);
  }

  simularAcaoDePagamento() {
    this.isLoading = true;
    console.log('Processando pagamento...');
    setTimeout(() => {
      console.log('Pagamento concluído!');
      this.isLoading = false;
    }, 3000); 
  }
}