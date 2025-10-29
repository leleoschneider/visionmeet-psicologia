import { Component, inject, Optional } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { FiltroSidebarComponent } from '../../filtro-sidebar/filtro-sidebar';

@Component({
  selector: 'app-filtro-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    FiltroSidebarComponent
  ],
  templateUrl: './filtro-dialog.html',
  styleUrls: ['./filtro-dialog.css']
})
export class FiltroDialogComponent {
  private dialogRef = inject(MatDialogRef<FiltroDialogComponent>);

  fechar(): void {
    this.dialogRef.close();
  }

  aplicarFiltros(): void {
    this.dialogRef.close({ aplicou: true });
  }
}