// pages/DiscoverPage.jsx
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Users, 
  GraduationCap, 
  Building2, 
  AlertCircle,
  Filter,
  MapPin
} from 'lucide-react';

// Fetch all profiles from API
// Fetch all profiles from API
const fetchProfiles = async () => {
  const token = localStorage.getItem('token');
  
  if (!token) {
    throw new Error('No authentication token found');
  }

  const response = await fetch('http://localhost:8080/api/profile/all', {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Unauthorized - Please log in again');
    }
    throw new Error(`Failed to fetch profiles: ${response.statusText}`);
  }

  const data = await response.json();
  
  // ✅ FIX: Check if response has 'content' property (paginated response)
  // If yes, return the content array, otherwise return the data directly
  if (data.content && Array.isArray(data.content)) {
    return data.content;
  }
  
  // If it's already an array, return it as is
  if (Array.isArray(data)) {
    return data;
  }
  
  // If neither, return empty array to prevent errors
  console.error('Unexpected API response format:', data);
  return [];
};

// Skeleton Loader for Profile Cards
const ProfileCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 animate-pulse">
      <div className="flex items-start space-x-4">
        {/* Avatar skeleton */}
        <div className="w-16 h-16 bg-gray-200 rounded-full flex-shrink-0"></div>
        
        <div className="flex-1 space-y-3">
          {/* Name skeleton */}
          <div className="h-5 bg-gray-200 rounded w-32"></div>
          
          {/* Info skeletons */}
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-40"></div>
            <div className="h-4 bg-gray-200 rounded w-36"></div>
          </div>
          
          {/* Bio skeleton */}
          <div className="space-y-2">
            <div className="h-3 bg-gray-200 rounded w-full"></div>
            <div className="h-3 bg-gray-200 rounded w-4/5"></div>
          </div>
        </div>
      </div>
      
      {/* Button skeleton */}
      <div className="mt-4 h-10 bg-gray-200 rounded-lg"></div>
    </div>
  );
};

// Individual Profile Card Component
const ProfileCard = ({ profile }) => {
  const navigate = useNavigate();

  // Get initials for avatar fallback
  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Truncate bio to specific length
  const truncateBio = (text, maxLength = 120) => {
    if (!text) return 'No bio available';
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-blue-200 transition-all duration-300 overflow-hidden group">
      <div className="p-6">
        <div className="flex items-start space-x-4 mb-4">
          {/* Avatar */}
          {profile.avatarUrl ? (
            <img
              src={profile.avatarUrl}
              alt={`${profile.displayName}'s avatar`}
              className="w-16 h-16 rounded-full border-2 border-gray-200 object-cover flex-shrink-0"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
          ) : null}
          <div
            className={`w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0 ${
              profile.avatarUrl ? 'hidden' : 'flex'
            }`}
          >
            {getInitials(profile.displayName)}
          </div>

          {/* Profile Info */}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
              {profile.displayName || 'Anonymous User'}
            </h3>
            
            {/* Major */}
            {profile.major && (
              <div className="flex items-center text-sm text-gray-600 mt-1">
                <GraduationCap className="w-4 h-4 mr-1 flex-shrink-0" />
                <span className="truncate">{profile.major}</span>
              </div>
            )}
            
            {/* University */}
            {profile.university && (
              <div className="flex items-center text-sm text-gray-600 mt-1">
                <Building2 className="w-4 h-4 mr-1 flex-shrink-0" />
                <span className="truncate">{profile.university}</span>
              </div>
            )}
          </div>
        </div>

        {/* Bio */}
        <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
          {truncateBio(profile.bio)}
        </p>

        {/* View Profile Button */}
        <button
          onClick={() => navigate(`/profile/${profile.id}`)}
          className="w-full px-4 py-2 bg-blue-50 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200"
        >
          View Profile
        </button>
      </div>
    </div>
  );
};

// Error Display Component
const ErrorDisplay = ({ message, onRetry }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-12 text-center">
      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <AlertCircle className="w-8 h-8 text-red-600" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">Unable to Load Profiles</h3>
      <p className="text-gray-600 mb-6">{message}</p>
      <button
        onClick={onRetry}
        className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
      >
        Try Again
      </button>
    </div>
  );
};

// Empty State Component
const EmptyState = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-12 text-center">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Users className="w-8 h-8 text-gray-400" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">No Students Found</h3>
      <p className="text-gray-600">Try adjusting your search or filters</p>
    </div>
  );
};

// Main Discover Page Component
export const DiscoverPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMajor, setFilterMajor] = useState('');
  const [filterUniversity, setFilterUniversity] = useState('');

  // Fetch profiles with React Query
  const { data: profiles, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['profiles'],
    queryFn: fetchProfiles,
    retry: 1,
    onError: (err) => {
      // Redirect to login if unauthorized
      if (err.message.includes('Unauthorized')) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    }
  });

  // Filter profiles based on search and filters
  const filteredProfiles = profiles?.filter(profile => {
    const matchesSearch = !searchQuery || 
      profile.displayName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      profile.bio?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesMajor = !filterMajor || 
      profile.major?.toLowerCase().includes(filterMajor.toLowerCase());
    
    const matchesUniversity = !filterUniversity || 
      profile.university?.toLowerCase().includes(filterUniversity.toLowerCase());
    
    return matchesSearch && matchesMajor && matchesUniversity;
  }) || [];

  // Get unique majors and universities for filter dropdowns
  const uniqueMajors = [...new Set(profiles?.map(p => p.major).filter(Boolean))];
  const uniqueUniversities = [...new Set(profiles?.map(p => p.university).filter(Boolean))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Discover Students
            </h1>
            <p className="text-lg text-gray-600">
              Connect with peers from your university and beyond
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name or bio..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="max-w-2xl mx-auto mt-4 flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <select
                value={filterMajor}
                onChange={(e) => setFilterMajor(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              >
                <option value="">All Majors</option>
                {uniqueMajors.map((major) => (
                  <option key={major} value={major}>{major}</option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <select
                value={filterUniversity}
                onChange={(e) => setFilterUniversity(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              >
                <option value="">All Universities</option>
                {uniqueUniversities.map((university) => (
                  <option key={university} value={university}>{university}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, index) => (
              <ProfileCardSkeleton key={index} />
            ))}
          </div>
        )}

        {/* Error State */}
        {isError && (
          <ErrorDisplay 
            message={error?.message || 'Something went wrong'} 
            onRetry={refetch}
          />
        )}

        {/* Success State - Show Profiles */}
        {!isLoading && !isError && (
          <>
            {/* Results Count */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-gray-600">
                Found <span className="font-semibold text-gray-900">{filteredProfiles.length}</span> {filteredProfiles.length === 1 ? 'student' : 'students'}
              </p>
              
              {/* Clear Filters Button */}
              {(searchQuery || filterMajor || filterUniversity) && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setFilterMajor('');
                    setFilterUniversity('');
                  }}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Clear Filters
                </button>
              )}
            </div>

            {/* Profile Grid */}
            {filteredProfiles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProfiles.map((profile) => (
                  <div
                    key={profile.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${Math.min(filteredProfiles.indexOf(profile) * 0.05, 0.5)}s` }}
                  >
                    <ProfileCard profile={profile} />
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState />
            )}
          </>
        )}
      </div>
    </div>
  );
};