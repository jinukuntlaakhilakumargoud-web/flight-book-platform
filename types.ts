
export type AppState = 'HERO' | 'SEARCH' | 'RESULTS' | 'SEATS' | 'CHECKOUT' | 'CONFIRMATION';

export interface Flight {
  id: string;
  airline: string;
  airlineLogo: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  currency: string;
  seatsAvailable: number;
  class: 'Economy' | 'Premium' | 'Business' | 'First';
}

export interface Seat {
  id: string;
  row: number;
  label: string;
  class: 'Economy' | 'Premium' | 'Business' | 'First';
  isOccupied: boolean;
  price: number;
}

export interface UserSelection {
  flight: Flight | null;
  seat: Seat | null;
  passengers: number;
}
