import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimationsAsync(),
    
    // Provedores que você já tinha
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    
    // Provedor para o idioma (português)
    { provide: LOCALE_ID, useValue: 'pt-BR' },
    
    // Provedores necessários para o MatDatepicker
    MatDatepickerModule,
    MatNativeDateModule,
  ]
};