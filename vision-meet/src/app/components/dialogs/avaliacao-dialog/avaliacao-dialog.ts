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
  templateUrl: './avaliacao-dialog.html',
  styleUrl: './avaliacao-dialog.css'
})
export class AvaliacaoDialog {
  private readonly dialogRef = inject(MatDialogRef<AvaliacaoDialog>);


  enviarDenuncia(){
    alert("Denuncia do supervisor enviada");
    this.dialogRef.close(false);
  }

  fecharModal(){
    this.dialogRef.close(false);
  }


}

