import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'sobre-nos',
  imports: [
    CommonModule
  ],
  templateUrl: './sobre-nos.html',
  styleUrl: './sobre-nos.css'
})
export class SobreNosComponent {

  pessoas = [
    {
      nome: 'Renato Presoto',
      atribuicao: 'Desenvolvedor Back-end',
      imagem: '/assets/images/renato-presoto.png',
      linkedin: 'https://linkedin.com/in/renato-presoto',
      email: 'renatopresoto1@gmail.com',
      sobre: 'loremx1'
    },
    {
      nome: 'Maria Silva',
      atribuicao: 'UX Designer',
      imagem: '/assets/images/mulher-sorrindo.png',
      linkedin: 'https://linkedin.com/in/maria',
      email: 'maria@email.com',
      sobre: 'Profissional com experiência em design de interfaces e usabilidade...'
    }
  ];
}
