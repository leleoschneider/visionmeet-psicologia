import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-avaliacao-dialog',
  imports: [
    CommonModule,
    MatDialogModule,
    MatSelectModule
  ],
  templateUrl: './denuncia-dialog.html',
  styleUrl: './denuncia-dialog.css'
})
export class DenunciaDialog {
  private readonly dialogRef = inject(MatDialogRef<DenunciaDialog>);

  motivosReport = [
    { value: 'etica', viewValue: 'Violação do Código de Ética Profissional' },
    { value: 'sigilo', viewValue: 'Quebra de sigilo dos casos discutidos em supervisão' },
    { value: 'vinculo', viewValue: 'Conflito de interesses ou duplo vínculo com o supervisionado' },
    { value: 'discriminacao', viewValue: 'Discriminação ou preconceito de qualquer natureza' },
    { value: 'inadequado', viewValue: 'Orientações inadequadas ou prejudiciais para o paciente ou supervisionado' },
    { value: 'assedio', viewValue: 'Assédio moral ou sexual' },
    { value: 'comprometimento', viewValue: 'Falta de comprometimento (pontualidade, faltas frequentes, abandono da supervisão)' },
    { value: 'cobranca', viewValue: 'Cobranças abusivas ou falta de transparência financeira' },
    { value: 'descumprimento', viewValue: 'Descumprimento de contratos ou acordos estabelecidos' },
    { value: 'outro', viewValue: 'Outro motivo' }

  ];

  enviarDenuncia(){
    alert("Denuncia do supervisor enviada");
    this.dialogRef.close(false);
  }

  fecharModal(){
    this.dialogRef.close(false);
  }


}