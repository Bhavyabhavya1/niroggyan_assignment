import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Appointment, Doctor } from '../types';
import { doctors } from '../data/doctors';

interface AppointmentState {
  doctors: Doctor[];
  appointments: Appointment[];
  searchQuery: string;
  selectedSpecialization: string;
}

type AppointmentAction =
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_SPECIALIZATION'; payload: string }
  | { type: 'ADD_APPOINTMENT'; payload: Appointment }
  | { type: 'UPDATE_DOCTOR_AVAILABILITY'; payload: { doctorId: string; availability: Doctor['availability'] } };

const initialState: AppointmentState = {
  doctors,
  appointments: [],
  searchQuery: '',
  selectedSpecialization: '',
};

const appointmentReducer = (state: AppointmentState, action: AppointmentAction): AppointmentState => {
  switch (action.type) {
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SET_SPECIALIZATION':
      return { ...state, selectedSpecialization: action.payload };
    case 'ADD_APPOINTMENT':
      return { ...state, appointments: [...state.appointments, action.payload] };
    case 'UPDATE_DOCTOR_AVAILABILITY':
      return {
        ...state,
        doctors: state.doctors.map(doctor =>
          doctor.id === action.payload.doctorId
            ? { ...doctor, availability: action.payload.availability }
            : doctor
        ),
      };
    default:
      return state;
  }
};

const AppointmentContext = createContext<{
  state: AppointmentState;
  dispatch: React.Dispatch<AppointmentAction>;
} | null>(null);

export const AppointmentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appointmentReducer, initialState);

  return (
    <AppointmentContext.Provider value={{ state, dispatch }}>
      {children}
    </AppointmentContext.Provider>
  );
};

export const useAppointment = () => {
  const context = useContext(AppointmentContext);
  if (!context) {
    throw new Error('useAppointment must be used within an AppointmentProvider');
  }
  return context;
};