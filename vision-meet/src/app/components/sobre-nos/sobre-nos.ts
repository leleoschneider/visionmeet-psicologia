import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { AnimateOnScrollDirective } from '../../directives/animate-on-scroll';

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    AnimateOnScrollDirective 
  ],
  templateUrl: './sobre-nos.html',
  styleUrls: ['./sobre-nos.css']
})
export class SobreNosComponent {
  
  teamMembers = [
    {
      name: 'Renato Presoto',
      role: 'Desenvolvedor Fullstack',
      imageUrl: '/assets/images/renato.jpeg',
      linkedin: 'https://www.linkedin.com/in/renato-presoto/',
      gitlab: 'https://gitlab.com/renatopresoto1',
      email: 'mailto:renatopresoto1@gmail.com'
    },
    {
      name: 'Leonardo Schneider',
      role: 'Desenvolvedor Frontend',
      imageUrl: '/assets/images/leonardo.jpeg',
      linkedin: 'https://www.linkedin.com/in/leonardoschneiderr/',
      gitlab: 'https://gitlab.com/',
      email: 'mailto:schneiderrdev@gmail.com'
    },
    {
      name: 'Thiago Brancalhão',
      role: 'Desenvolvedor Frontend',
      imageUrl: '/assets/images/thiagob.jpeg',
      linkedin: 'https://www.linkedin.com/in/thiago-brancalhao-5492431a2/',
      gitlab: 'https://gitlab.com/thiago.brancalhao',
      email: 'mailto:thiagohenbrancalhao@gmail.com'
    },
    {
      name: 'Thiago Castilho',
      role: 'BDA',
      imageUrl: '/assets/images/thiagoc.jpeg',
      linkedin: 'https://www.linkedin.com/in/thiago-castilho-a85b64320/',
      gitlab: 'https://gitlab.com/',
      email: 'mailto:thi.456castilho@gmail.com '
    },
 
  ];

  constructor() { }
}