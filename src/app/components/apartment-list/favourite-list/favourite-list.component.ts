import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-favourite-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './favourite-list.component.html',
  styleUrl: './favourite-list.component.css'
})
export class FavouriteListComponent {

}
