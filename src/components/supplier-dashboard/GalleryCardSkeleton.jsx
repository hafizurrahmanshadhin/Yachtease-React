const GalleryCardSkeleton = () => {
  return (
    <div className="p-4 sm:p-6 rounded border-[0.75px] border-light border-opacity-30 text-white flex flex-col gap-2 sm:gap-4 animate-pulse">
      {/* Image skeleton */}
      <div className="w-full aspect-[333/393] rounded overflow-hidden relative bg-gray-600">
        {/* Action icon skeleton positioned like in GalleryCard */}
        <div className="absolute right-3 bottom-5 w-6 h-6 bg-gray-500 rounded"></div>
      </div>
    </div>
  );
};

export default GalleryCardSkeleton;
