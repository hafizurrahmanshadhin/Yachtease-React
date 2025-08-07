const ArticleCardSkeleton = () => {
  return (
    <div className="rounded-[10px] bg-[#0A1318] px-6 pt-8 pb-5 flex flex-col gap-6 md:gap-7 animate-pulse">
      <div className="rounded-md md:rounded-lg xl:rounded-[10px] w-full h-[203px] bg-gray-700"></div>
      <div className="flex flex-col justify-between flex-1 gap-4">
        <div>
          <div className="h-6 bg-gray-700 rounded mb-2.5"></div>
          <div className="h-4 bg-gray-700 rounded"></div>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="h-4 bg-gray-700 rounded w-20"></div>
          <div className="w-5 h-5 bg-gray-700 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCardSkeleton;
