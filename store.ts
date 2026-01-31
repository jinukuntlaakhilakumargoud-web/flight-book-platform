
import { create } from 'zustand';
import { AppState, Flight, Seat, UserSelection } from './types';

interface Store {
  currentStep: AppState;
  selection: UserSelection;
  setStep: (step: AppState) => void;
  selectFlight: (flight: Flight) => void;
  selectSeat: (seat: Seat) => void;
  reset: () => void;
}

export const useStore = create<Store>((set) => ({
  currentStep: 'HERO',
  selection: {
    flight: null,
    seat: null,
    passengers: 1,
  },
  setStep: (step) => set({ currentStep: step }),
  selectFlight: (flight) => set((state) => ({ 
    selection: { ...state.selection, flight },
    currentStep: 'SEATS'
  })),
  selectSeat: (seat) => set((state) => ({
    selection: { ...state.selection, seat },
    currentStep: 'CHECKOUT'
  })),
  reset: () => set({ 
    currentStep: 'HERO', 
    selection: { flight: null, seat: null, passengers: 1 } 
  }),
}));
