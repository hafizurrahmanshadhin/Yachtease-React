const MessageSkeleton = () => {
  return (
    <div className="flex items-center p-3 rounded animate-pulse">
      <div className="flex-1 flex items-start justify-between gap-6">
        <div className="flex items-start gap-3">
          {/* Avatar skeleton */}
          <div className="w-10 h-10 rounded-full bg-gray-600"></div>
          <div className="space-y-1">
            {/* Name skeleton */}
            <div className="h-4 bg-gray-600 rounded w-24"></div>
            {/* Message text skeleton */}
            <div className="h-3 bg-gray-600 rounded w-32"></div>
          </div>
        </div>
        {/* Time skeleton */}
        <div className="h-3 bg-gray-600 rounded w-12"></div>
      </div>
    </div>
  );
};

export default MessageSkeleton;
