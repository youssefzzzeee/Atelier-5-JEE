import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LocationService } from '../../services/location.service';
import { Location } from '../../models/fuel.model';

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.css'
})
export class LocationsComponent implements OnInit {
  locations: Location[] = [];
  locationForm: FormGroup;
  editMode = false;
  currentEditId: number | null = null;

  constructor(
    private locationService: LocationService,
    private formBuilder: FormBuilder
  ) {
    this.locationForm = this.formBuilder.group({
      locationName: ['', Validators.required],
      city: ['', Validators.required],
      address: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadLocations();
  }

  loadLocations(): void {
    this.locationService.fetchAllLocations().subscribe({
      next: (data) => this.locations = data,
      error: (err) => console.error('Error loading locations:', err)
    });
  }

  submitForm(): void {
    if (this.locationForm.valid) {
      const locationData = this.locationForm.value;
      if (this.editMode && this.currentEditId) {
        this.locationService.updateLocation(this.currentEditId, locationData).subscribe({
          next: () => {
            this.loadLocations();
            this.clearForm();
          },
          error: (err) => console.error('Error updating location:', err)
        });
      } else {
        this.locationService.addLocation(locationData).subscribe({
          next: () => {
            this.loadLocations();
            this.clearForm();
          },
          error: (err) => console.error('Error creating location:', err)
        });
      }
    }
  }

  editLocation(location: Location): void {
    this.editMode = true;
    this.currentEditId = location.locationId!;
    this.locationForm.patchValue({
      locationName: location.locationName,
      city: location.city,
      address: location.address
    });
  }

  deleteLocation(id: number): void {
    if (confirm('Are you sure you want to delete this location?')) {
      this.locationService.removeLocation(id).subscribe({
        next: () => this.loadLocations(),
        error: (err) => console.error('Error deleting location:', err)
      });
    }
  }

  clearForm(): void {
    this.locationForm.reset();
    this.editMode = false;
    this.currentEditId = null;
  }
}

