import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink } from '@angular/router';
import { Logout } from '../logout/logout';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Cadastro } from '../../services/cadastro/cadastro';
import { CommonModule } from '@angular/common';
import { RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    MatDialogModule,
    CommonModule,
    RouterLinkActive
],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  private dialog = inject(MatDialog);
  private cadastroService = inject(Cadastro);

  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  OpenModalLogout(): void {
    this.dialog.open(Logout, {
    width: '320px',
    maxWidth: '90vw',
    autoFocus: 'dialog',
    panelClass: 'minimal-dialog-container'
    });
  }
  get usuarioLogado() {
    return this.cadastroService.getUsuarioLogado();
  }

}
