import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; 
import { ApartmentRoutingModule } from './apartment-routing.module';

// Standalone components (should already have standalone: true in @Component)
import { ApartmentListComponent } from './apartment-list.component';
import { DetailComponent } from './detail/detail.component';
import { CreateUpdateComponent } from './create-update/create-update.component';
import { FavouriteListComponent } from './favourite-list/favourite-list.component';
import { ListingsListComponent } from './listings-list/listings-list.component';

@NgModule({ 
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ApartmentRoutingModule,

    // standalone components
    ApartmentListComponent,
    DetailComponent,
    CreateUpdateComponent,
    FavouriteListComponent,
    ListingsListComponent
  ],
   exports: [ApartmentListComponent]
})
export class ApartmentModule {}
