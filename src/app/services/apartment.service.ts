import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApartmentService {
  private apartments: any[] = [];  // Local in-memory list

  getAll() {
    return this.apartments;
  }

  add(apartment: any) {
    apartment.id = Date.now(); // simple unique ID
    this.apartments.push(apartment);
  }

  update(id: number, updatedApartment: any) {
    const index = this.apartments.findIndex(a => a.id === id);
    if (index !== -1) {
      this.apartments[index] = { ...this.apartments[index], ...updatedApartment };
    }
  }

  delete(id: number) {
    this.apartments = this.apartments.filter(a => a.id !== id);
  }
}
