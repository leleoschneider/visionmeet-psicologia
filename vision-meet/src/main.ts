import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app'; // Caminho e nome do componente corrigidos

// Importe e registre o locale para português
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';

registerLocaleData(localePt);

import { register } from 'swiper/element/bundle';
register();





bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

  

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));