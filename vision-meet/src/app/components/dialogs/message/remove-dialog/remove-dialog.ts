import { Component, inject } from '@angular/core';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-remove-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIcon
  ],
  templateUrl: './remove-dialog.html',
  styleUrl: './remove-dialog.css',
  standalone: true
})
export class RemoveDialog {
  private dialogRef = inject(MatDialog);

  onCancelar() {
    this.dialogRef.closeAll(); // fecha o modal
  }

}
