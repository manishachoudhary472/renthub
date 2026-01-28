import { Component,TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ModalService } from '../../../services/modal.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PreviewScreenComponent } from '../preview-screen/preview-screen.component';


@Component({
  selector: 'app-create-update',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,PreviewScreenComponent ],
  templateUrl: './create-update.component.html',
  styleUrl: './create-update.component.css'
})
export class CreateUpdateComponent {
  apartmentForm: FormGroup;
  @ViewChild('modal') modal!: PreviewScreenComponent;

  
  // Amenity options
  amenitiesList: Array<'Gym/Fitness Center' | 'Swimming Pool' | 'Car Park' | 'Visitors Parking'| 'Power Backup' | 'Garbage Disposal' | 'Private Lawn' | 'Water Heater' | 'Plant Security System' | 'Laundry Service' | 'Elevator' | 'Club House'> = [
    'Gym/Fitness Center',
    'Swimming Pool',
    'Car Park',
    'Visitors Parking',
    'Power Backup',
    'Garbage Disposal',
    'Private Lawn',
    'Water Heater',
    'Plant Security System',
    'Laundry Service',
    'Elevator',
    'Club House'
  ];

  constructor(private router: Router, private fb: FormBuilder,private modalService: ModalService) {
    this.apartmentForm = this.fb.group({
      apartmentBuilding: ['', Validators.required],
      apartmentName: ['', Validators.required],
      sharedProperty: ['no', Validators.required],
      location: ['', Validators.required],
      squareFeet: [null, [Validators.required, Validators.min(100)]],
      leaseType: ['long', Validators.required],
      expectedRent: [null, Validators.required],
      negotiable: [false],
      priceMode: ['perMonth', Validators.required],
      furnished: ['no', Validators.required],
      amenities: this.buildAmenitiesControls(),
      title: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.maxLength(1400)]],
    });
  }

  private buildAmenitiesControls() {
    const group: any = {};
    this.amenitiesList.forEach(a => {
      group[a] = [false];
    });
    return this.fb.group(group);
  }
openModal(modal: any) {
  if (this.apartmentForm.valid) {
    modal.open(); 
  } else {
    this.apartmentForm.markAllAsTouched();
  }
}
getSelectedAmenities(): string[] {
  const amenities = this.apartmentForm.value.amenities;
  return Object.keys(amenities).filter(key => amenities[key]);
}

onSubmit() {
  if (this.apartmentForm.valid) {
    console.log('✅ Submitting Data:', this.apartmentForm.value);

    // Add record locally

    // Navigate to list view
    this.router.navigate(['/apartment/list']);

    // Reset form
    this.apartmentForm.reset({
      sharedProperty: 'no',
      leaseType: 'long',
      priceMode: 'perMonth',
      furnished: 'no',
      amenities: this.amenitiesList.reduce((acc, a) => ({ ...acc, [a]: false }), {})
    });
  } else {
    this.apartmentForm.markAllAsTouched();
  }
}
}
