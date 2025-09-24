import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout';
import { LoginComponent } from './components/login/login';
import { TipoPerfilComponent } from './components/tipo-perfil/tipo-perfil';
import { CadastroInicialComponent } from './components/cadastro-inicial/cadastro-inicial';
import { CadastroComplementarComponent } from './components/cadastro-complementar/cadastro-complementar';
import { PaginaOfertasComponent } from './components/pagina-ofertas/pagina-ofertas';
import { LandingComponent } from './components/landing/landing';
import { SobreNosComponent } from './components/sobre-nos/sobre-nos';
import { SuporteComponent } from './components/suporte/suporte';
import { DetalheOfertaComponent } from './components/detalhe-oferta/detalhe-oferta';
import { MinhasSupervisoesComponent } from './components/minhas-supervisoes/minhas-supervisoes';
import { NotFound } from './components/not-found/not-found';
import { PaginaPagamentoComponent } from './components/pagina-pagamento/pagina-pagamento';
import { PerfilUsuarioComponent } from './components/perfil-usuario/perfil-usuario';

export const routes: Routes = [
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
        path: 'detalhe-oferta/:id',
        component: DetalheOfertaComponent,
        title: 'Detalhes da Supervisão'
      },
      {
        path: 'minhas-supervisoes',
        component: MinhasSupervisoesComponent,
        title: 'Minhas Supervisões'
      },
      {
        path: 'landing',
        component: LandingComponent,
        title: 'Home'
      },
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
        path: 'pagina-pagamento',
        component: PaginaPagamentoComponent,
        title: 'Pagamento'
      },
      {
        path: 'detalhe-oferta',
        component: DetalheOfertaComponent,
        title: 'Detallhes'
      },
      {
        path: 'perfil-usuario',
        component: PerfilUsuarioComponent,
        title: 'Perfil'
      },
      // redireciona a rota raiz para uma página padrão com layout
      { path: '', redirectTo: 'landing', pathMatch: 'full' },
      { path: '**', component: NotFound }
    ]
  }
];
