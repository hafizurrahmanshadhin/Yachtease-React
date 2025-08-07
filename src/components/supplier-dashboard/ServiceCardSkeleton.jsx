const ServiceCardSkeleton = () => {
  return (
    <div className="p-4 sm:p-6 rounded border-[0.75px] border-light border-opacity-30 text-white flex flex-col gap-2 sm:gap-4 animate-pulse">
      {/* Image skeleton */}
      <div className="w-full aspect-video overflow-hidden bg-gray-600 rounded"></div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between relative">
          {/* Title skeleton */}
          <div className="h-6 bg-gray-600 rounded w-3/4"></div>
          {/* Action icon skeleton */}
          <div className="w-6 h-6 bg-gray-600 rounded ml-auto"></div>
        </div>
        {/* Description skeleton */}
        <div className="space-y-2">
          <div className="h-4 bg-gray-600 rounded w-full"></div>
          <div className="h-4 bg-gray-600 rounded w-2/3"></div>
        </div>
      </div>
    </div>
  );
};

export default ServiceCardSkeleton;
