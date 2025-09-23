import { Component, inject } from '@angular/core';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { Cadastro } from '../../services/cadastro/cadastro';
import { MatIcon } from '@angular/material/icon';


@Component({
  selector: 'app-logout',
  standalone: true,
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIcon,
  ],
  templateUrl: './logout.html',
  styleUrl: './logout.css'
})
export class Logout {
  private dialogRef = inject(MatDialogRef<Logout>);
  private router = inject(Router);
  private cadastroService = inject(Cadastro);

  onCancelar() {
    this.dialogRef.close(false); // fecha o modal
  }

 Desconectar() {
  this.cadastroService.logout();
  this.dialogRef.close(true);
  this.router.navigate(['/login']);
  console.log('Usuário Desconectado')
}

}