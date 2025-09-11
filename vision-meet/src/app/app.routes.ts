import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { TipoPerfilComponent } from './components/tipo-perfil/tipo-perfil';
import { CadastroInicialComponent } from './components/cadastro-inicial/cadastro-inicial';
import { CadastroComplementarComponent } from './components/cadastro-complementar/cadastro-complementar';
import { HeaderComponent } from './components/header/header';
import { PaginaOfertasComponent } from './components/pagina-ofertas/pagina-ofertas';
import { PerfilUsuarioComponent } from './components/perfil-usuario/perfil-usuario';
import { DetalheOfertaComponent } from './components/detalhe-oferta/detalhe-oferta';
import { MinhasSupervisoesComponent } from './components/minhas-supervisoes/minhas-supervisoes';
import { FiltroSidebarComponent } from './components/filtro-sidebar/filtro-sidebar';
import { LandingPageComponent } from './components/landing-page/landing-page';
import { SobreNosComponent } from './components/sobre-nos/sobre-nos';
import { SuporteComponent } from './components/suporte/suporte';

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
    path: 'pagina-ofertas',
    component: PaginaOfertasComponent,
    title: 'Feed de Ofertas'
  },

  {
    path: 'perfil-usuario',
    component: PerfilUsuarioComponent,
    title: 'Perfil do usuário'
  },

    {
    path: 'detalhe-oferta',
    component: DetalheOfertaComponent,
    title: 'Detalhes'
  },

  {
    path: 'minhas-supervisoes',
    component: MinhasSupervisoesComponent,
    title: 'Minhas Supervisões'
  },

  {
    path: 'landing-page',
    component: LandingPageComponent,
    title: 'Home'
  },

  {
    path: 'sobre-nos',
    component: SobreNosComponent,
    title: 'Sobre Nós'
  },

  {
    path: 'suporte',
    component: SuporteComponent,
    title: 'Suporte ao cliente'
  },

];