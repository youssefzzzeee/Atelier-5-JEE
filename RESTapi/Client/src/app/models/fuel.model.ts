export interface Location {
  locationId?: number;
  locationName: string;
  city: string;
  address: string;
  fuels?: Fuel[];
}

export interface Fuel {
  fuelId?: number;
  fuelName: string;
  fuelDescription: string;
  locations?: Location[];
}

export interface PriceRecord {
  recordId?: number;
  recordDate: string;
  price: number;
  location: Location;
  fuel: Fuel;
}

