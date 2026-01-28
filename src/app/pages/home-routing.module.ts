import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { authGuard } from '../services/auth.guard';

const routes: Routes = [
  { path: '', component: HomeComponent }
  ,
  {
    path: 'apartment',canActivate: [authGuard],
    loadChildren: () =>
      import('../components/apartment-list/apartment.module').then(m => m.ApartmentModule,)
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule {}
