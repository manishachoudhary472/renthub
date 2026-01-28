import { Routes } from '@angular/router'; 
import { NotFoundComponent } from './pages/not-found/not-found.component';

export const routes: Routes = [
{
    path: '',
    loadChildren: () =>
      import('./pages/home.module').then(m => m.HomeModule)
  },
  
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./auth/login/login.component').then(m => m.LoginComponent)
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./auth/register/register.component').then(m => m.RegisterComponent)
      }
    ]
  }, 
    { path: '**', component:NotFoundComponent }
];
