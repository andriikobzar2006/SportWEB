import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', canActivate: [AuthGuard], loadComponent: () => import('./components/match-list/match-list.component').then(m => m.MatchListComponent) },
  { path: 'matches/:id', canActivate: [AuthGuard], loadComponent: () => import('./components/match-detail/match-detail.component').then(m => m.MatchDetailComponent) },
  { path: 'create', canActivate: [AuthGuard], loadComponent: () => import('./components/match-form/match-form.component').then(m => m.MatchFormComponent) },
  { path: 'spinner', loadComponent: () => import('./components/spinner/spinner.component').then(m => m.SpinnerComponent) },
  { path: 'login', loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./components/register/register.component').then(m => m.RegisterComponent) },
  { path: 'about', loadComponent: () => import('./components/about/about.component').then(m => m.AboutComponent) },
  { path: '**', redirectTo: '' }
];
