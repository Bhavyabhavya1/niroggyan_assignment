export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  image: string;
  rating: number;
  experience: number;
  about: string;
  education: string;
  availability: 'available' | 'busy' | 'offline';
  consultationFee: number;
  availableSlots: string[];
}

export interface Appointment {
  id: string;
  doctorId: string;
  patientName: string;
  email: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

export interface AppointmentForm {
  patientName: string;
  email: string;
  date: string;
  time: string;
}