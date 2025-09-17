import { Component, inject } from '@angular/core';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-logout',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './logout.html',
  styleUrl: './logout.css'
})
export class Logout {
  private dialogRef = inject(MatDialogRef<Logout>);

  onCancelar() {
    this.dialogRef.close(false); // fecha modal e retorna "false"
  }

  Desconectar() {
    this.dialogRef.close(true); // fecha modal e retorna "true"
    // aqui você pode limpar o localStorage, redirecionar para login, etc
  }
}
