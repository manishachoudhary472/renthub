import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { HeaderComponent } from '../../components/layouts/header/header.component';
import { SliderComponent } from '../../components/slider/slider.component';
import { ApartmentListComponent } from '../../components/apartment-list/apartment-list.component';
import { Router, RouterModule } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone:true,
  imports: [RouterModule,SliderComponent,ApartmentListComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent  implements OnInit{
  isLoggedIn = false;
  apartments: any[] = []; 
  limitedApartments: any[] = [];
  constructor(@Inject(PLATFORM_ID) private platformId: Object,private router: Router,private auth: AuthService) {
    // this.isLoggedIn = !!localStorage.getItem('authToken');
    // if (isPlatformBrowser(this.platformId)) {
    //   this.isLoggedIn = !!localStorage.getItem('authToken');
    //   console.log(this.isLoggedIn,'this.isLoggedIn')
    // }
  }
   ngOnInit(){
     this.auth.isLoggedIn$.subscribe(status => {
      this.isLoggedIn = status;
    });
    // this.isLoggedIn = this.auth.isLoggedIn();
  }
  goToPage() {
    console.log(this.isLoggedIn,'this.isLoggedIn')
    if (this.isLoggedIn) {
      this.router.navigate(['/apartment/list']);
    } else {
      this.router.navigate(['/auth/login']);
    }
  }
}
