import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import apartmentsData from '../../../../json-files/apartment-list.json';

@Component({
  selector: 'app-detail',
  imports: [RouterModule],
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.css']
})
export class DetailComponent  implements OnInit {
  apartment: any;
  id!: number;
  apartments = apartmentsData.data.apartmentsData;

  commentsMap: { [apartmentId: number]: string[] } = {};
  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.id = +this.route.snapshot.paramMap.get('id')!; 
    this.apartment = this.apartments[this.id];
    // Initialize comment array if not exists
    if (!this.commentsMap[this.id]) {
      this.commentsMap[this.id] = [];
    }
  }

  get comments(): string[] {
    return this.commentsMap[this.id] || [];
  }

  addComment(commentInput: HTMLInputElement) {
    const value = commentInput.value.trim();
    if (value) {
      this.commentsMap[this.id].push(value);
      commentInput.value = '';
    }
  }
}