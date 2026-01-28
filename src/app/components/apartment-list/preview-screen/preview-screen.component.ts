import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-preview-screen',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './preview-screen.component.html',
  styleUrls: ['./preview-screen.component.css']
})
export class PreviewScreenComponent {
  @Input() formData: any;
  @Output() submit = new EventEmitter<void>();
  @Input() selectedAmenities: string[] = [];

  @ViewChild('content', { static: true }) content!: TemplateRef<any>;  // 👈 this is important
  private modalRef?: NgbModalRef;

  constructor(private modalService: NgbModal) {}

  open() {
    this.modalRef = this.modalService.open(this.content, { size: 'lg' });
  }

  close() {
    this.modalRef?.close();
  }
  getSelectedAmenities(): string[] {
  if (!this.formData?.amenities) return [];
  return Object.keys(this.formData.amenities).filter(
    key => this.formData.amenities[key]
  );
}

  handleSubmit() {
    this.submit.emit();
    this.close();
  }
}
