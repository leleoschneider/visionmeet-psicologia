import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Firebase } from '../../services/firebase/firebase';
import { getFirestore, doc, getDoc, Timestamp } from 'firebase/firestore';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { DenunciaDialog } from '../dialogs/denuncia-dialog/denuncia-dialog';
import { AvaliacaoDialog } from '../dialogs/avaliacao-dialog/avaliacao-dialog';
import { AddDialog } from '../dialogs/message/add-dialog/add-dialog';
import { RemoveDialog } from '../dialogs/message/remove-dialog/remove-dialog';


@Component({
  selector: 'app-detalhe-oferta',
  templateUrl: './detalhe-oferta.html',
  styleUrls: ['./detalhe-oferta.css'],
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatDialogModule,
  ]
})
export class DetalheOfertaComponent implements OnInit {

  private dialog = inject(MatDialog);
  private CDR = inject(ChangeDetectorRef);

  supervisao: any;
  ofertaId: string = '';
  private db: any;
  vagasArray: { img: string; alt: string }[] = [];
  inscritoIndex: number | null = null;
  

  constructor(
    private route: ActivatedRoute,
    private firebaseService: Firebase
  ) {
    // Inicializa o Firestore usando o app do serviço
    const app = this.firebaseService.getConection();
    this.db = getFirestore(app);
  }

  ngOnInit(): void {
    
    this.ofertaId = this.route.snapshot.paramMap.get('id') || '';
    if (this.ofertaId) {
      this.carregarOferta(this.ofertaId);
    }

  }

  async carregarOferta(id: string) {
    try {
      const docRef = doc(this.db, 'ofertas', id);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        console.warn('Oferta não encontrada!');
        return;
      }

      const data = docSnap.data();
      console.log('Dados da oferta', data);

      // Supervisor seguro
      const supervisorRaw = (data['supervisor'] && Array.isArray(data['supervisor']) && data['supervisor'].length > 0)
        ? data['supervisor'][0]
        : { nome: 'Não definido', crp: '', estrelas: 0 };

      // Datas seguras
      const criadaEmDate = data['criadaEm']?.toDate ? data['criadaEm'].toDate() : new Date();
      const disponibilidadeDate = data['disponiblidade']?.toDate ? data['disponiblidade'].toDate() : new Date();

      // Participantes / Vagas
      const participantes = Array.isArray(data['participantes']) ? data['participantes'] : [];
      const vagasOcupadas = participantes.length;
      const vagasTotais = data['vagasTotais'] || Math.max(vagasOcupadas, 5);
        this.vagasArray = Array.from({ length: vagasTotais }, (_, i) => ({
        img: i < vagasOcupadas ? '/assets/images/sofa-ocupado.png' : '/assets/images/sofa-vazio.png',
        alt: `vaga ${i + 1}`
      }));


      // Função auxiliar para objetos booleanos
      const mapBooleanFields = (obj: Record<string, boolean> | undefined) =>
        obj ? Object.keys(obj).filter(k => obj[k]).join(', ') : '';

      // Montagem do objeto supervisao
      this.supervisao = {
        supervisor: {
          nome: supervisorRaw.nome || 'Não definido',
          cargo: 'Supervisor Clínico',
          crp: supervisorRaw.crp || '',
          linhaTeorica: data['lnTeoricaPrincipal'] || '',
          foto: '/assets/images/homem-sorrindo.png',
          estrelas: supervisorRaw.estrelas || 0
        },
        titulo: data['titulo'] || 'Sem título',
        dataCriacao: criadaEmDate,
        sobreSupervisor: data['sobreSupervisor'] || '',
        sobreSupervisao: data['descricao'] || '',
        vagasTotais,
        vagasOcupadas: vagasOcupadas,
        vagasArray: this.vagasArray,
        dataInscricaoFim: disponibilidadeDate,
        data: disponibilidadeDate,
        horario: data['horario'] || 'Definir horário',
        endereco: data['endereco'] || 'Definir endereço',
        frequencia: mapBooleanFields(data['frequencia']),
        formatoSupervisao: data['formatoSupervisao'] || '',
        modalidades: mapBooleanFields(data['modalidade']),
        formasPagamento: mapBooleanFields(data['formasPagamento']),
        plataformas: mapBooleanFields(data['plataformas']),
        publicoAlvo: mapBooleanFields(data['publicoAlvo'])
      };
      this.CDR.detectChanges();
      console.log('Objeto supervisao final:', this.supervisao);

    } catch (error) {
      console.error('Erro ao carregar oferta:', error);
    }
  }
  openDenuncia(): void {
      this.dialog.open(DenunciaDialog, {
      width: '620px',
      autoFocus: 'dialog',
      panelClass: 'minimal-dialog-container'
      });
    }
  
  openAvaliacao(): void {
    this.dialog.open(AvaliacaoDialog, {
      width: '620px',
      autoFocus: 'dialog',
      panelClass: 'minimal-dialog-container'
      });
  }
  OpenModalAddDialog(): void {
      this.dialog.open(AddDialog, {
      width: '320px',
      maxWidth: '90vw',
      autoFocus: 'dialog',
      panelClass: 'minimal-dialog-container'
      });
    }
    OpenModalRemoveDialog(): void {
        this.dialog.open(RemoveDialog, {
        width: '320px',
        maxWidth: '90vw',
        autoFocus: 'dialog',
        panelClass: 'minimal-dialog-container'
        });
      }


     inscrever() {
 const vagaIndex = this.vagasArray.findIndex(v => v.img.includes('sofa-vazio'));
 if (vagaIndex !== -1) {
   this.vagasArray[vagaIndex].img = '/assets/images/renato.jpeg';
   this.inscritoIndex = vagaIndex;
   this.vagasArray[vagaIndex].alt = 'Leonardo';
   this.supervisao.vagasOcupadas++;
   this.OpenModalAddDialog();
     
 }

  }

   sairDaSala() {
    if (this.inscritoIndex !== null) {
      this.vagasArray[this.inscritoIndex].img = '/assets/images/sofa-vazio.png';
      this.vagasArray[this.inscritoIndex].alt = 'vaga 1';
      this.inscritoIndex = null;
      this.supervisao.vagasOcupadas--;
      this.OpenModalRemoveDialog();
    }

  }

}
