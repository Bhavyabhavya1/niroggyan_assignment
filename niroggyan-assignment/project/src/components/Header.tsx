import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Stethoscope, ArrowLeft } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            {!isHomePage && (
              <Link
                to="/"
                className="mr-4 p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </Link>
            )}
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Stethoscope className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">HealthCare</h1>
                <p className="text-xs text-gray-500">Book Your Appointment</p>
              </div>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center text-sm text-gray-600">
              <span>Need help? Call</span>
              <span className="ml-1 font-semibold text-blue-600">1-800-HEALTH</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;