import { Component, Input, OnInit } from '@angular/core';
import { ListingsListComponent } from './listings-list/listings-list.component';
import { RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-apartment-list',
  standalone:true,
  imports: [ListingsListComponent,CommonModule,
    RouterModule,  
    RouterOutlet  
  ],
  templateUrl: './apartment-list.component.html',
  styleUrl: './apartment-list.component.css'
})
export class ApartmentListComponent implements OnInit{
  
    ngOnInit() {
      
    }
}
