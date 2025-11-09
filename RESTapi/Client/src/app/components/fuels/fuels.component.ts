import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FuelService } from '../../services/fuel.service';
import { Fuel } from '../../models/fuel.model';

@Component({
  selector: 'app-fuels',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './fuels.component.html',
  styleUrl: './fuels.component.css'
})
export class FuelsComponent implements OnInit {
  fuels: Fuel[] = [];
  fuelForm: FormGroup;
  editMode = false;
  currentEditId: number | null = null;

  constructor(
    private fuelService: FuelService,
    private formBuilder: FormBuilder
  ) {
    this.fuelForm = this.formBuilder.group({
      fuelName: ['', Validators.required],
      fuelDescription: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadFuels();
  }

  loadFuels(): void {
    this.fuelService.fetchAllFuels().subscribe({
      next: (data) => this.fuels = data,
      error: (err) => console.error('Error loading fuels:', err)
    });
  }

  submitForm(): void {
    if (this.fuelForm.valid) {
      const fuelData = this.fuelForm.value;
      if (this.editMode && this.currentEditId) {
        this.fuelService.updateFuel(this.currentEditId, fuelData).subscribe({
          next: () => {
            this.loadFuels();
            this.clearForm();
          },
          error: (err) => console.error('Error updating fuel:', err)
        });
      } else {
        this.fuelService.addFuel(fuelData).subscribe({
          next: () => {
            this.loadFuels();
            this.clearForm();
          },
          error: (err) => console.error('Error creating fuel:', err)
        });
      }
    }
  }

  editFuel(fuel: Fuel): void {
    this.editMode = true;
    this.currentEditId = fuel.fuelId!;
    this.fuelForm.patchValue({
      fuelName: fuel.fuelName,
      fuelDescription: fuel.fuelDescription
    });
  }

  deleteFuel(id: number): void {
    if (confirm('Are you sure you want to delete this fuel?')) {
      this.fuelService.removeFuel(id).subscribe({
        next: () => this.loadFuels(),
        error: (err) => console.error('Error deleting fuel:', err)
      });
    }
  }

  clearForm(): void {
    this.fuelForm.reset();
    this.editMode = false;
    this.currentEditId = null;
  }
}

