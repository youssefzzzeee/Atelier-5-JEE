import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PriceRecord } from '../models/fuel.model';

@Injectable({
  providedIn: 'root'
})
export class PriceRecordService {
  private apiBaseUrl = 'http://localhost:8080/api/v1/prices';

  constructor(private httpClient: HttpClient) { }

  fetchAllPriceRecords(): Observable<PriceRecord[]> {
    return this.httpClient.get<PriceRecord[]>(this.apiBaseUrl);
  }

  fetchPriceRecordById(id: number): Observable<PriceRecord> {
    return this.httpClient.get<PriceRecord>(`${this.apiBaseUrl}/${id}`);
  }

  fetchPriceRecordsByLocation(locationId: number): Observable<PriceRecord[]> {
    return this.httpClient.get<PriceRecord[]>(`${this.apiBaseUrl}/location/${locationId}`);
  }

  fetchPriceRecordsByFuel(fuelId: number): Observable<PriceRecord[]> {
    return this.httpClient.get<PriceRecord[]>(`${this.apiBaseUrl}/fuel/${fuelId}`);
  }

  fetchPriceRecordsByLocationAndFuel(locationId: number, fuelId: number): Observable<PriceRecord[]> {
    return this.httpClient.get<PriceRecord[]>(`${this.apiBaseUrl}/location/${locationId}/fuel/${fuelId}`);
  }

  addPriceRecord(priceRecord: PriceRecord): Observable<PriceRecord> {
    return this.httpClient.post<PriceRecord>(this.apiBaseUrl, priceRecord);
  }

  updatePriceRecord(id: number, priceRecord: PriceRecord): Observable<PriceRecord> {
    return this.httpClient.put<PriceRecord>(`${this.apiBaseUrl}/${id}`, priceRecord);
  }

  removePriceRecord(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.apiBaseUrl}/${id}`);
  }
}

