import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ModalService {
  
  private isOpenSignal = signal<boolean>(false);

  public readonly isOpen = this.isOpenSignal.asReadonly();

  constructor() { }

  open() {
    this.isOpenSignal.set(true);
  }

  close() {
    this.isOpenSignal.set(false);
  }
}