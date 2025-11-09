import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PriceRecordService } from '../../services/price-record.service';
import { LocationService } from '../../services/location.service';
import { FuelService } from '../../services/fuel.service';
import { PriceRecord, Location, Fuel } from '../../models/fuel.model';

@Component({
  selector: 'app-price-records',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './price-records.component.html',
  styleUrl: './price-records.component.css'
})
export class PriceRecordsComponent implements OnInit {
  priceRecords: PriceRecord[] = [];
  locations: Location[] = [];
  fuels: Fuel[] = [];
  priceRecordForm: FormGroup;
  editMode = false;
  currentEditId: number | null = null;
  selectedLocationId: number | null = null;

  constructor(
    private priceRecordService: PriceRecordService,
    private locationService: LocationService,
    private fuelService: FuelService,
    private formBuilder: FormBuilder
  ) {
    this.priceRecordForm = this.formBuilder.group({
      locationId: ['', Validators.required],
      fuelId: ['', Validators.required],
      recordDate: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.loadLocations();
    this.loadFuels();
    this.loadPriceRecords();
  }

  loadLocations(): void {
    this.locationService.fetchAllLocations().subscribe({
      next: (data) => this.locations = data,
      error: (err) => console.error('Error loading locations:', err)
    });
  }

  loadFuels(): void {
    this.fuelService.fetchAllFuels().subscribe({
      next: (data) => this.fuels = data,
      error: (err) => console.error('Error loading fuels:', err)
    });
  }

  loadPriceRecords(): void {
    this.priceRecordService.fetchAllPriceRecords().subscribe({
      next: (data) => this.priceRecords = data,
      error: (err) => console.error('Error loading price records:', err)
    });
  }

  onLocationChange(): void {
    const locationId = this.priceRecordForm.get('locationId')?.value;
    if (locationId) {
      this.selectedLocationId = locationId;
      this.priceRecordService.fetchPriceRecordsByLocation(locationId).subscribe({
        next: (data) => this.priceRecords = data,
        error: (err) => console.error('Error loading price records by location:', err)
      });
    } else {
      this.selectedLocationId = null;
      this.loadPriceRecords();
    }
  }

  onFilterChange(event: any): void {
    const locationId = event.target.value;
    if (locationId) {
      this.selectedLocationId = parseInt(locationId);
      this.priceRecordService.fetchPriceRecordsByLocation(parseInt(locationId)).subscribe({
        next: (data) => this.priceRecords = data,
        error: (err) => console.error('Error loading price records by location:', err)
      });
    } else {
      this.selectedLocationId = null;
      this.loadPriceRecords();
    }
  }

  submitForm(): void {
    if (this.priceRecordForm.valid) {
      const formData = this.priceRecordForm.value;
      const priceRecord: PriceRecord = {
        recordDate: formData.recordDate,
        price: formData.price,
        location: { locationId: formData.locationId } as Location,
        fuel: { fuelId: formData.fuelId } as Fuel
      };

      if (this.editMode && this.currentEditId) {
        this.priceRecordService.updatePriceRecord(this.currentEditId, priceRecord).subscribe({
          next: () => {
            this.loadPriceRecords();
            this.clearForm();
          },
          error: (err) => console.error('Error updating price record:', err)
        });
      } else {
        this.priceRecordService.addPriceRecord(priceRecord).subscribe({
          next: () => {
            this.loadPriceRecords();
            this.clearForm();
          },
          error: (err) => console.error('Error creating price record:', err)
        });
      }
    }
  }

  editPriceRecord(priceRecord: PriceRecord): void {
    this.editMode = true;
    this.currentEditId = priceRecord.recordId!;
    this.priceRecordForm.patchValue({
      locationId: priceRecord.location.locationId,
      fuelId: priceRecord.fuel.fuelId,
      recordDate: priceRecord.recordDate,
      price: priceRecord.price
    });
  }

  deletePriceRecord(id: number): void {
    if (confirm('Are you sure you want to delete this price record?')) {
      this.priceRecordService.removePriceRecord(id).subscribe({
        next: () => this.loadPriceRecords(),
        error: (err) => console.error('Error deleting price record:', err)
      });
    }
  }

  clearForm(): void {
    this.priceRecordForm.reset();
    this.editMode = false;
    this.currentEditId = null;
    this.selectedLocationId = null;
  }

  getLocationName(locationId: number): string {
    const location = this.locations.find(l => l.locationId === locationId);
    return location ? location.locationName : 'N/A';
  }

  getFuelName(fuelId: number): string {
    const fuel = this.fuels.find(f => f.fuelId === fuelId);
    return fuel ? fuel.fuelName : 'N/A';
  }
}

