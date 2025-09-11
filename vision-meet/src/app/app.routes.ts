import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout'; 
import { LoginComponent } from './components/login/login';
import { TipoPerfilComponent } from './components/tipo-perfil/tipo-perfil';
import { CadastroInicialComponent } from './components/cadastro-inicial/cadastro-inicial';
import { CadastroComplementarComponent } from './components/cadastro-complementar/cadastro-complementar';
import { PaginaOfertasComponent } from './components/pagina-ofertas/pagina-ofertas';
import { LandingPageComponent } from './components/landing-page/landing-page';
import { SobreNosComponent } from './components/sobre-nos/sobre-nos';
import { SuporteComponent } from './components/suporte/suporte';


export const routes: Routes = [
  
  {
    path: 'login', 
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
    path: '',
    component: MainLayoutComponent, 
    children: [ 
      {
        path: 'pagina-ofertas', 
        component: PaginaOfertasComponent,
        title: 'Feed de Ofertas'
      },
    
      {
        path: 'sobre-nos',
        component: SobreNosComponent,
        title: 'Sobre Nós'
      },
      {
        path: 'suporte',
        component: SuporteComponent,
        title: 'Suporte'
      },
      
      {
        path: 'home', 
        component: LandingPageComponent,
        title: 'Home'
      },
      // redireciona a rota raiz para uma página padrão com layout
      { path: '', redirectTo: 'home', pathMatch: 'full' }
    ]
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