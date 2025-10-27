export const ProfileSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
      {/* Header Background */}
      <div className="h-32 bg-gradient-to-r from-gray-200 to-gray-300"></div>
      
      {/* Profile Content */}
      <div className="px-8 pb-8">
        {/* Avatar */}
        <div className="relative -mt-16 mb-6">
          <div className="w-32 h-32 rounded-full bg-gray-300 border-4 border-white shadow-lg"></div>
        </div>

        {/* Name */}
        <div className="h-8 bg-gray-200 rounded-lg w-48 mb-4"></div>
        
        {/* Info Items */}
        <div className="space-y-3 mb-6">
          <div className="h-5 bg-gray-200 rounded w-36"></div>
          <div className="h-5 bg-gray-200 rounded w-40"></div>
        </div>

        {/* Bio */}
        <div className="space-y-2 mb-6">
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          <div className="h-4 bg-gray-200 rounded w-4/6"></div>
        </div>

        {/* Button */}
        <div className="h-12 bg-gray-200 rounded-lg w-full"></div>
      </div>
    </div>
  );
};