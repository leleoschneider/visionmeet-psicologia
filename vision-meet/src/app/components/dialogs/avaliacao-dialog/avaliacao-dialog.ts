import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-avaliacao-dialog',
  imports: [
    CommonModule,
    MatDialogModule,
    MatSelectModule,
    MatIconModule
  ],
  templateUrl: './avaliacao-dialog.html',
  styleUrl: './avaliacao-dialog.css'
})
export class AvaliacaoDialog {
  private readonly dialogRef = inject(MatDialogRef<AvaliacaoDialog>);

  avaliacao: number = 0;


  setAvaliacao(novaAvaliacao: number): void {
    if (this.avaliacao === novaAvaliacao) {
      this.avaliacao = 0;
    } else {
      this.avaliacao = novaAvaliacao;
    }
  }

  enviarAvaliacao(){
    alert("Avaliação do supervisor enviada");
    this.dialogRef.close(false);
  }

  fecharModal(){
    this.dialogRef.close(false);
  }


}

