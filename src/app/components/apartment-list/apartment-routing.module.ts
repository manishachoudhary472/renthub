import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ApartmentListComponent } from './apartment-list.component';

const routes: Routes = [
  {
    path: '',
    children: [
      // ✅ redirect empty path to 'list'
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'list'
      },
      {
        path: 'list',
        loadComponent: () =>
          import('./listings-list/listings-list.component')
            .then(m => m.ListingsListComponent)
      },
      {
        path: 'detail',
        loadComponent: () =>
          import('./detail/detail.component')
            .then(m => m.DetailComponent)
      },
      {
        path: 'add',
        loadComponent: () =>
          import('./create-update/create-update.component')
            .then(m => m.CreateUpdateComponent)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ApartmentRoutingModule {}
