import { Directive, ElementRef, AfterViewInit, Input } from '@angular/core';

@Directive({
  selector: '[appAnimateOnScroll]',
  standalone: true
})
export class AnimateOnScrollDirective implements AfterViewInit {
  
  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    this.setupObserver();
  }

  private setupObserver() {
    const options = {
      rootMargin: '0px',
      threshold: 0.2 // animação dispara quando 20% do elemento estiver visível
    };

    const observer = new IntersectionObserver((entries, observerInstance) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // adiciona a classe quando o elemento entra na tela
          this.el.nativeElement.classList.add('is-visible');
          // aara de observar o elemento para a animação não repetir
          observerInstance.unobserve(this.el.nativeElement);
        }
      });
    }, options);

    // começa a observar o elemento
    observer.observe(this.el.nativeElement);
  }
}