
import { Flight, Seat } from './types';

export const MOCK_FLIGHTS: Flight[] = [
  {
    id: 'SB101',
    airline: 'Skybound Prime',
    airlineLogo: 'https://picsum.photos/seed/sb1/40/40',
    origin: 'LHR',
    destination: 'JFK',
    departureTime: '10:30 AM',
    arrivalTime: '01:45 PM',
    duration: '7h 15m',
    price: 840,
    currency: 'USD',
    seatsAvailable: 42,
    class: 'Business'
  },
  {
    id: 'SB202',
    airline: 'AeroLux',
    airlineLogo: 'https://picsum.photos/seed/sb2/40/40',
    origin: 'LHR',
    destination: 'JFK',
    departureTime: '02:00 PM',
    arrivalTime: '05:15 PM',
    duration: '7h 15m',
    price: 1250,
    currency: 'USD',
    seatsAvailable: 12,
    class: 'First'
  },
  {
    id: 'SB303',
    airline: 'Horizon Air',
    airlineLogo: 'https://picsum.photos/seed/sb3/40/40',
    origin: 'LHR',
    destination: 'JFK',
    departureTime: '06:45 PM',
    arrivalTime: '10:00 PM',
    duration: '7h 15m',
    price: 450,
    currency: 'USD',
    seatsAvailable: 156,
    class: 'Economy'
  }
];

export const MOCK_SEATS: Seat[] = Array.from({ length: 40 }, (_, i) => ({
  id: `S-${i}`,
  row: Math.floor(i / 4) + 1,
  label: ['A', 'B', 'C', 'D'][i % 4],
  class: i < 8 ? 'Business' : 'Economy',
  isOccupied: Math.random() > 0.7,
  price: i < 8 ? 200 : 0
}));
