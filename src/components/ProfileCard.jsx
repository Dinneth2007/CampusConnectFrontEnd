import { useNavigate } from "react-router-dom";
import { GraduationCap,Building2,User,Calendar,Edit } from "lucide-react";
export const ProfileCard = ({ profile }) => {
  const navigate = useNavigate();

  // Format date helper
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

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

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-xl">
      {/* Header Background with Gradient */}
      <div className="h-32 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 relative">
        <div className="absolute inset-0 bg-black opacity-10"></div>
      </div>

      {/* Profile Content */}
      <div className="px-8 pb-8">
        {/* Avatar */}
        <div className="relative -mt-16 mb-6">
          {profile.avatarUrl ? (
            <img
              src={profile.avatarUrl}
              alt={`${profile.displayName}'s avatar`}
              className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
          ) : null}
          <div
            className={`w-32 h-32 rounded-full border-4 border-white shadow-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold ${
              profile.avatarUrl ? 'hidden' : 'flex'
            }`}
          >
            {getInitials(profile.displayName)}
          </div>
        </div>

        {/* Display Name */}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {profile.displayName || 'Anonymous User'}
        </h1>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {/* Major */}
          {profile.major && (
            <div className="flex items-center space-x-3 text-gray-700">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">Major</p>
                <p className="font-semibold">{profile.major}</p>
              </div>
            </div>
          )}

          {/* University */}
          {profile.university && (
            <div className="flex items-center space-x-3 text-gray-700">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Building2 className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">University</p>
                <p className="font-semibold">{profile.university}</p>
              </div>
            </div>
          )}
        </div>

        {/* Bio */}
        {profile.bio && (
          <div className="mb-6">
            <div className="flex items-center space-x-2 mb-2">
              <User className="w-4 h-4 text-gray-400" />
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">About</h3>
            </div>
            <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg">
              {profile.bio}
            </p>
          </div>
        )}

        {/* Last Updated */}
        {profile.updatedAt && (
          <div className="flex items-center space-x-2 text-sm text-gray-500 mb-6">
            <Calendar className="w-4 h-4" />
            <span>Last updated: {formatDate(profile.updatedAt)}</span>
          </div>
        )}

        {/* Edit Profile Button */}
        <button
          onClick={() => navigate('/profile/edit')}
          className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
        >
          <Edit className="w-5 h-5" />
          <span>Edit Profile</span>
        </button>

        {/* Profile Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">0</div>
            <div className="text-xs text-gray-500">Posts</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">0</div>
            <div className="text-xs text-gray-500">Followers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">0</div>
            <div className="text-xs text-gray-500">Following</div>
          </div>
        </div>
      </div>
    </div>
  );
};