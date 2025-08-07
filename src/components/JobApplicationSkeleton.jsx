const JobApplicationSkeleton = () => {
  return (
    <div className="flex items-center justify-between w-full animate-pulse">
      <div className="flex items-center gap-4">
        {/* Avatar skeleton */}
        <div className="w-12 h-12 rounded-full bg-gray-600"></div>
        <div>
          {/* Name skeleton */}
          <div className="h-4 bg-gray-600 rounded mb-1 w-24"></div>
          {/* Experience and location skeleton */}
          <div className="flex items-center gap-2">
            <div className="h-3 bg-gray-600 rounded w-16"></div>
            <div className="w-1 h-1 rounded-full bg-gray-600"></div>
            <div className="h-3 bg-gray-600 rounded w-20"></div>
          </div>
        </div>
      </div>
      {/* Role badge skeleton */}
      <div className="h-6 bg-gray-600 rounded w-16"></div>
    </div>
  );
};

export default JobApplicationSkeleton;
