import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-slider',
  imports: [NgbCarouselModule],
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.css'
})
export class SliderComponent {
  constructor(private router: Router) {}

  goToDetail(event: Event) {
  event.stopPropagation(); // prevent carousel slide click
  this.router.navigate(['/apartment/detail']);
}
}
