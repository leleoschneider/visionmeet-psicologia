import { Component } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'termos-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './termos-dialog.html',
  styleUrls: ['./termos-dialog.css']
})
export class TermosDialogComponent {
  constructor(public dialogRef: MatDialogRef<TermosDialogComponent>) {}

  fechar(): void {
    this.dialogRef.close();
  }
}