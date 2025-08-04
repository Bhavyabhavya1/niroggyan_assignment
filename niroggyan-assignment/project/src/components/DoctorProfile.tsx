import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppointment } from '../context/AppointmentContext';
import { Star, Clock, DollarSign, GraduationCap, MapPin, Calendar } from 'lucide-react';

const DoctorProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { state } = useAppointment();
  
  const doctor = state.doctors.find(d => d.id === id);

  if (!doctor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Doctor Not Found</h2>
          <p className="text-gray-600 mb-4">The doctor you're looking for doesn't exist.</p>
          <Link
            to="/"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const getAvailabilityColor = (availability: typeof doctor.availability) => {
    switch (availability) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'busy':
        return 'bg-yellow-100 text-yellow-800';
      case 'offline':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getAvailabilityText = (availability: typeof doctor.availability) => {
    switch (availability) {
      case 'available':
        return 'Available Today';
      case 'busy':
        return 'Busy';
      case 'offline':
        return 'Currently Offline';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Doctor Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
          <div className="p-8">
            <div className="flex flex-col md:flex-row items-start space-y-6 md:space-y-0 md:space-x-8">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-gray-50 mx-auto md:mx-0"
              />
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{doctor.name}</h1>
                    <p className="text-xl text-blue-600 font-medium mb-4">{doctor.specialization}</p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-medium ${getAvailabilityColor(doctor.availability)} inline-block`}>
                    {getAvailabilityText(doctor.availability)}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start">
                    <Star className="h-5 w-5 text-yellow-400 fill-current mr-2" />
                    <span className="font-semibold text-gray-900">{doctor.rating}</span>
                    <span className="text-gray-500 ml-1">rating</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start">
                    <Clock className="h-5 w-5 text-gray-400 mr-2" />
                    <span className="text-gray-600">{doctor.experience} years exp.</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start">
                    <DollarSign className="h-5 w-5 text-gray-400 mr-2" />
                    <span className="text-gray-600">${doctor.consultationFee} consultation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">About Dr. {doctor.name.split(' ')[1]}</h2>
              <p className="text-gray-600 leading-relaxed">{doctor.about}</p>
            </div>

            {/* Education */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-4">
                <GraduationCap className="h-6 w-6 text-blue-600 mr-2" />
                <h2 className="text-xl font-semibold text-gray-900">Education & Training</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">{doctor.education}</p>
            </div>

            {/* Location */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-4">
                <MapPin className="h-6 w-6 text-blue-600 mr-2" />
                <h2 className="text-xl font-semibold text-gray-900">Clinic Location</h2>
              </div>
              <p className="text-gray-600">123 Medical Center Drive, Suite 456</p>
              <p className="text-gray-600">Healthcare City, HC 12345</p>
              <p className="text-gray-600 mt-2">Phone: (555) 123-4567</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Book Appointment */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Book Appointment</h3>
              
              {doctor.availability === 'available' ? (
                <div>
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">Available time slots today:</p>
                    <div className="grid grid-cols-2 gap-2">
                      {doctor.availableSlots.slice(0, 4).map((slot, index) => (
                        <div key={index} className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded text-center">
                          {slot}
                        </div>
                      ))}
                    </div>
                    {doctor.availableSlots.length > 4 && (
                      <p className="text-xs text-gray-500 mt-2">+{doctor.availableSlots.length - 4} more slots</p>
                    )}
                  </div>
                  <Link
                    to={`/book-appointment/${doctor.id}`}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 text-center block"
                  >
                    Book Appointment
                  </Link>
                </div>
              ) : doctor.availability === 'busy' ? (
                <div>
                  <p className="text-sm text-yellow-600 mb-4">Doctor is currently busy. Limited slots available.</p>
                  <Link
                    to={`/book-appointment/${doctor.id}`}
                    className="w-full bg-yellow-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-yellow-700 transition-colors duration-200 text-center block"
                  >
                    Join Waitlist
                  </Link>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-red-600 mb-4">Doctor is currently offline. Please try again later.</p>
                  <button
                    disabled
                    className="w-full bg-gray-300 text-gray-500 py-3 px-4 rounded-lg font-medium cursor-not-allowed"
                  >
                    Not Available
                  </button>
                </div>
              )}
            </div>

            {/* Quick Info */}
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex items-center mb-3">
                <Calendar className="h-5 w-5 text-blue-600 mr-2" />
                <h3 className="font-semibold text-blue-900">Quick Info</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-blue-700">Consultation Fee:</span>
                  <span className="font-medium text-blue-900">${doctor.consultationFee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-700">Experience:</span>
                  <span className="font-medium text-blue-900">{doctor.experience} years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-700">Rating:</span>
                  <span className="font-medium text-blue-900">{doctor.rating}/5.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;