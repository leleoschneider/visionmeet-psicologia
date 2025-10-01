import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'planos-assinatura',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './planos-assinatura.html',
  styleUrls: ['./planos-assinatura.css']
})
export class PlanosAssinaturaComponent {

  planos = [
    {
      nome: 'Iniciante',
      descricao: 'Perfeito para supervisores que estão começando a construir sua base de clientes.',
      preco: '79,90', 
      features: [
        'Até 5 supervisões simultâneas',
        '10% de taxa por supervisão',
        'Perfil visível na plataforma',
        'Suporte padrão via e-mail'
      ],
      isPopular: false
    },
    {
      nome: 'Profissional',
      descricao: 'O plano ideal para expandir seu alcance e otimizar suas taxas de serviço.',
      preco: '99,90', 
      features: [
        'Até 10 supervisões simultâneas',
        '7% de taxa por supervisão',
        'Perfil com destaque nas buscas',
        'Suporte prioritário'
      ],
      isPopular: true 
    },
    {
      nome: 'Premium',
      descricao: 'Para supervisores estabelecidos que buscam máxima visibilidade e as menores taxas.',
      preco: '119,90', 
      features: [
        'Até 15 supervisões simultâneas',
        '4% de taxa por supervisão',
        'Perfil Premium no topo das buscas',
        'Relatórios de desempenho'
      ],
      isPopular: false
    }
  ];
}