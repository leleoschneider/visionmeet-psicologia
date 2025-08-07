import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { TipoPerfilComponent } from './components/tipo-perfil/tipo-perfil';
import { CadastroComponent } from './components/cadastro-inicial/cadastro-inicial';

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
    path: 'cadastro',
    component: CadastroComponent,
    title: 'Cadastro'
  },

];