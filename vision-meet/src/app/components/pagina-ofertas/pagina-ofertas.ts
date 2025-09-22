import { ChangeDetectorRef, Component, inject, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { CriarOfertaDialogComponent } from '../dialogs/criar-oferta-dialog/criar-oferta-dialog';
import { Oferta } from '../../models/oferta.model'; 

import { FiltroSidebarComponent } from '../filtro-sidebar/filtro-sidebar';
import { CardOfertaComponent } from '../../components/card-oferta/card-oferta';

import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { Firebase } from '../../services/firebase/firebase';
import { collection, getDocs, getFirestore, Timestamp } from 'firebase/firestore';


@Component({
  selector: 'pagina-ofertas',
  standalone: true,
  imports: [
    CommonModule,
    FiltroSidebarComponent,
    CardOfertaComponent, // <-- Nosso novo componente!
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule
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
this.ofertas = querySnapshot.docs.map
      (doc => {
        const data = doc.data();
        return{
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
      })
      this.Cdr.detectChanges();
      console.log('Ofertas carregadas:', this.ofertas);

  } catch (error) {
    console.error('Erro ao carregar feed de ofertas:', error);
  }
  }

  abrirModalCriarOferta(): void {
       const dialogRef = this.dialog.open(CriarOfertaDialogComponent, {
      width: '800px',       
      maxWidth: '95vw',     
      autoFocus: 'first-tabbable', // foca no primeiro campo do formulário =  começa nele
    });

    dialogRef.afterClosed().subscribe(resultado => {
      if (resultado) {
        console.log('Dados da nova oferta a serem salvos:', resultado);
        // AQUI você chamaria o seu serviço para enviar os dados para a API
        // ex: this.ofertaService.criar(resultado).subscribe(...);
      } else {
        console.log('Criação de oferta foi cancelada.');
      }
    });
  }
}
