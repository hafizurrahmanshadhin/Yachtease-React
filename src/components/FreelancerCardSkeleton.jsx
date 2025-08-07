const FreelancerCardSkeleton = () => {
  return (
    <div className="p-5 rounded-lg border-[0.75px] border-light border-opacity-30 animate-pulse">
      <div className="flex items-start sm:flex-row flex-col gap-6">
        {/* Avatar skeleton */}
        <div className="w-28 h-28 rounded bg-gray-600"></div>

        <div className="flex-1 sm:w-max w-full">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              {/* Name skeleton */}
              <div className="h-6 bg-gray-600 rounded mb-2.5 w-3/4"></div>

              <div className="flex items-center gap-4 sm:gap-6 lg:gap-8 mt-2.5">
                {/* Location skeleton */}
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 bg-gray-600 rounded"></div>
                  <div className="h-3 bg-gray-600 rounded w-20"></div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Category badge skeleton */}
              <div className="h-6 bg-gray-600 rounded-full w-16"></div>
              {/* Favorite button skeleton */}
              <div className="w-6 h-6 bg-gray-600 rounded"></div>
            </div>
          </div>

          {/* Description skeleton */}
          <div className="py-4 space-y-2">
            <div className="h-4 bg-gray-600 rounded w-full"></div>
            <div className="h-4 bg-gray-600 rounded w-3/4"></div>
            <div className="h-4 bg-gray-600 rounded w-1/2"></div>
          </div>

          {/* Button skeleton */}
          <div className="h-8 bg-gray-600 rounded w-24"></div>
        </div>
      </div>
    </div>
  );
};

export default FreelancerCardSkeleton;
