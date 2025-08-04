import React from 'react';
import { useAppointment } from '../context/AppointmentContext';
import SearchBar from './SearchBar';
import DoctorCard from './DoctorCard';
import { Users, Clock, Shield, Heart } from 'lucide-react';

const LandingPage: React.FC = () => {
  const { state } = useAppointment();

  const filteredDoctors = state.doctors.filter(doctor => {
    const matchesSearch = state.searchQuery === '' || 
      doctor.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(state.searchQuery.toLowerCase());
    
    const matchesSpecialization = state.selectedSpecialization === '' || 
      doctor.specialization === state.selectedSpecialization;

    return matchesSearch && matchesSpecialization;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Your Health, Our Priority
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Book appointments with top-rated doctors in your area. Quality healthcare is just a click away.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              <div className="text-center">
                <Users className="h-8 w-8 mx-auto mb-2 text-blue-200" />
                <div className="text-2xl font-bold">200+</div>
                <div className="text-blue-200">Expert Doctors</div>
              </div>
              <div className="text-center">
                <Clock className="h-8 w-8 mx-auto mb-2 text-blue-200" />
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-blue-200">Available</div>
              </div>
              <div className="text-center">
                <Shield className="h-8 w-8 mx-auto mb-2 text-blue-200" />
                <div className="text-2xl font-bold">100%</div>
                <div className="text-blue-200">Secure</div>
              </div>
              <div className="text-center">
                <Heart className="h-8 w-8 mx-auto mb-2 text-blue-200" />
                <div className="text-2xl font-bold">10k+</div>
                <div className="text-blue-200">Happy Patients</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <SearchBar />
        
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Available Doctors</h2>
          <p className="text-gray-600">
            {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {filteredDoctors.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg">No doctors found matching your criteria.</div>
            <p className="text-gray-400 mt-2">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LandingPage;