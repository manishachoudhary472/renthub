import { CommonModule } from '@angular/common';
import { Component, OnInit, Optional } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';
import { filter } from 'rxjs/operators';
import apartmentsData from '../../../../json-files/apartment-list.json';
import { AuthService } from '../../../services/auth.service'; 


@Component({
  selector: 'app-listings-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './listings-list.component.html',
  styleUrls: ['./listings-list.component.css'],
  host: {
    'ngSkipHydration': '' 
  }
})
export class ListingsListComponent implements OnInit {
  isPreview = false;
  apartmentsArray: any[] = [];
  visibleApartments: any[] = [];  
  isLoggedIn = false;
  
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private auth: AuthService,        
    @Optional() private routers?: Router
  ) {
    if (this.routers) {
      this.isPreview = this.routers.url.includes('/apartment');
      this.routers.events
        .pipe(filter(event => event instanceof NavigationEnd))
        .subscribe((event: any) => {
          this.isPreview = event.url.includes('/apartment');
        });
    }
  }

  ngOnInit() {
    // load apartments once
    this.apartmentsArray = apartmentsData.data.apartmentsData;
console.log(this.isPreview ,'this.isPreview ')
    // subscribe to login state → auto update listings
    this.auth.isLoggedIn$.subscribe(status => {
      this.isLoggedIn = status;
      this.visibleApartments = this.isLoggedIn
        ? this.apartmentsArray
        : this.apartmentsArray.slice(0, 3);  // only 3 when logged out
    });
  }
}
