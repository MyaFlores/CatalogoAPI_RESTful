import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { ListaComponent } from './components/lista';
import { DetalleComponent } from './pages/detalle/detalle';
import { LoginComponent } from './pages/login/login';
import { NoEncontrado } from './pages/no-encontrado/no-encontrado';
import { authGuard } from './guards/auth-guard';
import { cambiosGuard } from './guards/cambios-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: Inicio, title: 'Inicio' },
  { path: 'catalogo', component: ListaComponent, title: 'Catálogo' },
  { path: 'catalogo/:id', component: DetalleComponent, title: 'Detalle' },
  { path: 'login', component: LoginComponent, title: 'Iniciar sesión' },
  {
    path: 'admin',
    // CARGA DIFERIDA: Solo se descarga si el guard nos deja entrar
    loadComponent: () => import('./pages/admin/admin').then((m) => m.AdminComponent),
    canActivate: [authGuard],
    canDeactivate: [cambiosGuard],
    title: 'Panel de Administración',
  },
  { path: '**', component: NoEncontrado, title: 'Página no encontrada' },
];