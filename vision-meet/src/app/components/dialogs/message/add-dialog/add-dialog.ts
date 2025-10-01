import { Component, inject } from '@angular/core';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-add-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIcon
  ],
  templateUrl: './add-dialog.html',
  styleUrl: './add-dialog.css'
})
export class AddDialog {
  private dialogRef = inject(MatDialog);

  onCancelar() {
    this.dialogRef.closeAll(); // fecha o modal
  }

}
