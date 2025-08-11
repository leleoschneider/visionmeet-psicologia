import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { TipoPerfilComponent } from './components/tipo-perfil/tipo-perfil';
import { CadastroInicialComponent } from './components/cadastro-inicial/cadastro-inicial';
import { CadastroComplementarComponent } from './components/cadastro-complementar/cadastro-complementar';
import { HeaderComponent } from './components/header/header';

export const routes: Routes = [
  {
    path: '',
    component: LoginComponent,
    title: 'Vision Meet - Login'
  },

  {
    path: 'tipo-perfil',
    component: TipoPerfilComponent,
    title: 'Cadastro'
  },

  {
    path: 'cadastro-inicial',
    component: CadastroInicialComponent,
    title: 'Cadastro'
  },

  {
    path: 'cadastro-complementar',
    component: CadastroComplementarComponent,
    title: 'Cadastro'
  },

  {
    path: 'header',
    component: HeaderComponent,
  },


];