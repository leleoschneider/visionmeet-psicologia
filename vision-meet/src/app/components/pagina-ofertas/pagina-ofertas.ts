import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CriarOfertaDialogComponent } from '../dialogs/criar-oferta-dialog/criar-oferta-dialog';
import { FiltroSidebarComponent } from '../filtro-sidebar/filtro-sidebar';
import { CardOfertaComponent } from '../../components/card-oferta/card-oferta';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { Firebase } from '../../services/firebase/firebase';
import { collection, getDocs, getFirestore, Timestamp } from 'firebase/firestore';
import { FiltroDialogComponent } from '../dialogs/filtro-dialog/filtro-dialog';


@Component({
  selector: 'pagina-ofertas',
  standalone: true,
  imports: [
    CommonModule,
    FiltroSidebarComponent,
    CardOfertaComponent,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatDialogModule
  ], 
  templateUrl: './pagina-ofertas.html',
  styleUrls: ['./pagina-ofertas.css']
})
export class PaginaOfertasComponent {
  private dialog = inject(MatDialog);
  private Cdr = inject(ChangeDetectorRef);

  ofertas: any[] = [];
  private db: any;

  constructor(private firebaseService: Firebase) {
    const app = this.firebaseService.getConection();
    this.db = getFirestore(app);
  }
  
  async ngOnInit() {
    this.buscarDadosOfertas();
  }

  async buscarDadosOfertas(){
    try {
      const querySnapshot = await getDocs(collection(this.db, 'ofertas'));
      this.ofertas = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          titulo: data['titulo'] || 'Sem título',
          tipo: data['formatoSupervisao'] || 'Não informado',
          crp: data['supervisor']?.[0]?.crp || 'CRP não informado',
          dataPublicacao: (data['criadaEm'] as Timestamp)?.toDate(),
          descricao: data['descricao'] || '',
          tags: Object.keys(data['publicoAlvo'] || {}).filter(k => data['publicoAlvo'][k]),
          autorNome: data['supervisor']?.[0]?.nome || 'Supervisor desconhecido',
          autorAvaliacao: data['supervisor']?.[0]?.estrelas || 0
        };
      });
      this.Cdr.detectChanges();
      console.log('Ofertas carregadas:', this.ofertas);
    } catch (error) {
      console.error('Erro ao carregar feed de ofertas:', error);
    }
  }

  abrirModalCriarOferta(): void {
    const dialogRef = this.dialog.open(CriarOfertaDialogComponent, { 
      
      width: 'clamp(500px, 80vw, 850px)',      
      maxWidth: '95vw',
      autoFocus: 'dialog',
      disableClose: true,
      panelClass: 'form-dialog-container'
    });

    dialogRef.afterClosed().subscribe(resultado => {
      if (resultado) {
        console.log('O modal foi fechado com sucesso! Recarregando ofertas...');
        this.buscarDadosOfertas(); 
      } else {
        console.log('Criação de oferta foi cancelada.');
      }

      
    });
  }
  abrirModalFiltro(): void {
  // A função open começa aqui...
  const dialogRef = this.dialog.open(FiltroDialogComponent, {
    width: '95vw',
    maxWidth: '500px',
    panelClass: 'filtro-dialog-container',
    autoFocus: false,
    // A propriedade 'position' que discutimos também pode ser adicionada aqui
    position: { top: '24px' } 
  }); // <--- O objeto de configuração fecha aqui, mas a expressão continua!

  // Agora, encadeamos o .afterClosed() diretamente no dialogRef
  dialogRef.afterClosed().subscribe(resultado => {
    if (resultado && resultado.aplicou) {
      console.log('Filtros aplicados!', resultado);
      // Aqui você pode chamar uma função para refazer a busca de ofertas com os filtros
    } else {
      console.log('O modal de filtro foi cancelado.');
    }
  });
}
}