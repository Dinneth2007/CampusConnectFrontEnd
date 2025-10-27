// pages/MyProfile.jsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { Edit, Calendar, GraduationCap, Building2, User, AlertCircle } from 'lucide-react';
import { ProfileCard } from '../components/ProfileCard';
import { ProfileSkeleton } from '../components/ProfileSkeleton';
import { ErrorDisplay } from '../components/ErrorDisplay';  
// Fetch profile data
const fetchProfile = async () => {
  const token = localStorage.getItem('token');
  
  if (!token) {
    throw new Error('No authentication token found');
  }

  const response = await fetch('http://localhost:8080/api/profile/me', {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Unauthorized - Please log in again');
    }
    throw new Error(`Failed to fetch profile: ${response.statusText}`);
  }

  return response.json();
};

// Skeleton Loader Component


// Main Profile Page Component
const MyProfile = () => {
  const navigate = useNavigate();

  // Fetch profile data with React Query
  const { data: profile, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['profile'],
    queryFn: fetchProfile,
    retry: 1,
    onError: (err) => {
      // Redirect to login if unauthorized
      if (err.message.includes('Unauthorized')) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Profile</h1>
          <p className="text-gray-600">View and manage your Campus Connect profile</p>
        </div>

        {/* Loading State */}
        {isLoading && <ProfileSkeleton />}

        {/* Error State */}
        {isError && (
          <ErrorDisplay 
            message={error?.message || 'Something went wrong'} 
            onRetry={refetch}
          />
        )}

        {/* Success State - Show Profile */}
        {!isLoading && !isError && profile && (
          <div className="animate-fade-in-up">
            <ProfileCard profile={profile} />
          </div>
        )}
      </div>
    </div>
  );
};

export default MyProfile;