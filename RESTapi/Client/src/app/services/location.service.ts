import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Location } from '../models/fuel.model';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private apiBaseUrl = 'http://localhost:8080/api/v1/locations';

  constructor(private httpClient: HttpClient) { }

  fetchAllLocations(): Observable<Location[]> {
    return this.httpClient.get<Location[]>(this.apiBaseUrl);
  }

  fetchLocationById(id: number): Observable<Location> {
    return this.httpClient.get<Location>(`${this.apiBaseUrl}/${id}`);
  }

  addLocation(location: Location): Observable<Location> {
    return this.httpClient.post<Location>(this.apiBaseUrl, location);
  }

  updateLocation(id: number, location: Location): Observable<Location> {
    return this.httpClient.put<Location>(`${this.apiBaseUrl}/${id}`, location);
  }

  removeLocation(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.apiBaseUrl}/${id}`);
  }
}

