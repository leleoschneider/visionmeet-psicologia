import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-card-supervisao',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './card-supervisao.html',
  styleUrls: ['./card-supervisao.css']
})
export class CardSupervisaoComponent {
  @Input() supervisao: any;

  counter(i: number) {
    if (i > 0) {
      return new Array(i);
    }
    return [];
  }
}