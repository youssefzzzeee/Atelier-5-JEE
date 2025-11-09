import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Fuel } from '../models/fuel.model';

@Injectable({
  providedIn: 'root'
})
export class FuelService {
  private apiBaseUrl = 'http://localhost:8080/api/v1/fuels';

  constructor(private httpClient: HttpClient) { }

  fetchAllFuels(): Observable<Fuel[]> {
    return this.httpClient.get<Fuel[]>(this.apiBaseUrl);
  }

  fetchFuelById(id: number): Observable<Fuel> {
    return this.httpClient.get<Fuel>(`${this.apiBaseUrl}/${id}`);
  }

  addFuel(fuel: Fuel): Observable<Fuel> {
    return this.httpClient.post<Fuel>(this.apiBaseUrl, fuel);
  }

  updateFuel(id: number, fuel: Fuel): Observable<Fuel> {
    return this.httpClient.put<Fuel>(`${this.apiBaseUrl}/${id}`, fuel);
  }

  removeFuel(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.apiBaseUrl}/${id}`);
  }
}

