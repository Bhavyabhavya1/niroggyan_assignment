import { Doctor } from '../types';

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Chen',
    specialization: 'Cardiologist',
    image: 'https://images.pexels.com/photos/5327653/pexels-photo-5327653.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    rating: 4.9,
    experience: 12,
    about: 'Dr. Sarah Chen is a renowned cardiologist with over 12 years of experience in treating heart conditions. She specializes in preventive cardiology and cardiac rehabilitation.',
    education: 'MD from Harvard Medical School, Cardiology Fellowship at Mayo Clinic',
    availability: 'available',
    consultationFee: 150,
    availableSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM']
  },
  {
    id: '2',
    name: 'Dr. Michael Rodriguez',
    specialization: 'Dermatologist',
    image: 'https://images.pexels.com/photos/612608/pexels-photo-612608.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    rating: 4.8,
    experience: 8,
    about: 'Dr. Michael Rodriguez is a board-certified dermatologist specializing in medical and cosmetic dermatology. He has extensive experience in treating skin cancer and aesthetic procedures.',
    education: 'MD from Stanford University, Dermatology Residency at UCSF',
    availability: 'available',
    consultationFee: 120,
    availableSlots: ['09:30 AM', '11:00 AM', '01:00 PM', '02:30 PM', '04:00 PM']
  },
  {
    id: '3',
    name: 'Dr. Emily Johnson',
    specialization: 'Pediatrician',
    image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    rating: 4.9,
    experience: 15,
    about: 'Dr. Emily Johnson is a compassionate pediatrician with 15 years of experience caring for children from infancy through adolescence. She focuses on preventive care and childhood development.',
    education: 'MD from Johns Hopkins University, Pediatrics Residency at Children\'s Hospital Boston',
    availability: 'busy',
    consultationFee: 100,
    availableSlots: ['08:00 AM', '09:00 AM', '03:00 PM', '04:00 PM']
  },
  {
    id: '4',
    name: 'Dr. David Park',
    specialization: 'Orthopedic Surgeon',
    image: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    rating: 4.7,
    experience: 18,
    about: 'Dr. David Park is an experienced orthopedic surgeon specializing in sports medicine and joint replacement. He has performed over 2,000 successful surgeries.',
    education: 'MD from UCLA, Orthopedic Surgery Residency at Hospital for Special Surgery',
    availability: 'available',
    consultationFee: 200,
    availableSlots: ['10:00 AM', '11:30 AM', '01:30 PM', '03:00 PM']
  },
  {
    id: '5',
    name: 'Dr. Lisa Thompson',
    specialization: 'Neurologist',
    image: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    rating: 4.8,
    experience: 10,
    about: 'Dr. Lisa Thompson is a neurologist specializing in headache disorders, epilepsy, and movement disorders. She is committed to providing personalized neurological care.',
    education: 'MD from Yale University, Neurology Residency at Massachusetts General Hospital',
    availability: 'offline',
    consultationFee: 180,
    availableSlots: []
  },
  {
    id: '6',
    name: 'Dr. James Wilson',
    specialization: 'General Practitioner',
    image: 'https://images.pexels.com/photos/5452274/pexels-photo-5452274.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    rating: 4.6,
    experience: 20,
    about: 'Dr. James Wilson is a family medicine physician with 20 years of experience providing comprehensive primary care to patients of all ages.',
    education: 'MD from University of Michigan, Family Medicine Residency at Cleveland Clinic',
    availability: 'available',
    consultationFee: 80,
    availableSlots: ['08:30 AM', '10:00 AM', '01:00 PM', '02:30 PM', '04:30 PM']
  }
];