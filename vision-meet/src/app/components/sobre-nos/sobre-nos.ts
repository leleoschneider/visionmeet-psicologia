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
    MatCardModule,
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
      role: 'Desenvolvedor Backend',
      imageUrl: '/assets/images/renato-presoto.png',
      linkedin: 'https://linkedin.com/in/',
      gitlab: 'https://gitlab.com/',
      email: 'mailto:ana.silva@visionmeet.com'
    },
    {
      name: 'Renato Presoto',
      role: 'Desenvolvedor Backend',
      imageUrl: '/assets/images/renato-presoto.png',
      linkedin: 'https://linkedin.com/in/',
      gitlab: 'https://gitlab.com/',
      email: 'mailto:ana.silva@visionmeet.com'
    },
    {
      name: 'Renato Presoto',
      role: 'Desenvolvedor Backend',
      imageUrl: '/assets/images/renato-presoto.png',
      linkedin: 'https://linkedin.com/in/',
      gitlab: 'https://gitlab.com/',
      email: 'mailto:ana.silva@visionmeet.com'
    },
    {
      name: 'Renato Presoto',
      role: 'Desenvolvedor Backend',
      imageUrl: '/assets/images/renato-presoto.png',
      linkedin: 'https://linkedin.com/in/',
      gitlab: 'https://gitlab.com/',
      email: 'mailto:ana.silva@visionmeet.com'
    },
 
  ];

  constructor() { }
}