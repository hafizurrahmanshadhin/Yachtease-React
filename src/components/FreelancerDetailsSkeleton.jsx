const FreelancerDetailsSkeleton = () => {
  return (
    <>
      <div className="p-4 sm:p-5 pb-6 sm:pb-12 rounded border-[0.75px] border-light border-opacity-30 animate-pulse">
        <div className="flex items-center gap-6 mb-4">
          {/* Back button skeleton */}
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 sm:w-5 sm:h-5 bg-gray-600 rounded"></div>
            <div className="h-4 bg-gray-600 rounded w-8"></div>
          </div>
          {/* Breadcrumb skeleton */}
          <div className="flex items-center gap-2">
            <div className="h-4 bg-gray-600 rounded w-8"></div>
            <div className="w-3 h-3 sm:w-4 sm:h-4 bg-gray-600 rounded"></div>
            <div className="h-4 bg-gray-600 rounded w-20"></div>
          </div>
        </div>

        <div className="flex sm:flex-row flex-col items-start justify-center gap-4 sm:gap-8 mt-1">
          {/* Avatar skeleton */}
          <div className="w-24 sm:w-32 lg:w-40 h-24 sm:h-32 lg:h-40 rounded-full bg-gray-600 shrink-0 mx-auto sm:mx-0"></div>

          <div className="flex-1">
            <div className="flex items-center gap-8 lg:gap-12 mb-2">
              {/* Name skeleton */}
              <div className="h-6 sm:h-7 lg:h-8 bg-gray-600 rounded w-32 sm:w-40 lg:w-48"></div>
              {/* Stars skeleton */}
              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-4 sm:w-5 h-4 sm:h-5 bg-gray-600 rounded"
                  ></div>
                ))}
              </div>
            </div>

            {/* Role skeleton */}
            <div className="h-4 sm:h-5 bg-gray-600 rounded w-24 sm:w-32 mb-2"></div>

            {/* Location skeleton */}
            <div className="flex items-center gap-1 mb-4">
              <div className="w-4 h-4 bg-gray-600 rounded"></div>
              <div className="h-4 bg-gray-600 rounded w-32 sm:w-40"></div>
            </div>

            {/* Buttons skeleton */}
            <div className="flex flex-wrap gap-4 sm:gap-6 md:gap-8">
              <div className="h-10 sm:h-12 bg-gray-600 rounded w-32 sm:w-40"></div>
              <div className="h-10 sm:h-12 bg-gray-600 rounded w-32 sm:w-40"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-start flex-col sm:flex-row gap-12 mt-6">
        <div className="w-full sm:w-[60%] flex flex-col justify-between gap-6">
          {/* About section skeleton */}
          <section>
            <div className="h-6 sm:h-7 bg-gray-600 rounded w-16 mb-3"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-600 rounded w-full"></div>
              <div className="h-4 bg-gray-600 rounded w-3/4"></div>
              <div className="h-4 bg-gray-600 rounded w-1/2"></div>
            </div>
          </section>

          {/* Experience section skeleton */}
          <section className="max-w-[560px] w-full">
            <div className="h-6 sm:h-7 bg-gray-600 rounded w-24 mb-3"></div>
            <div className="space-y-4">
              <div>
                <div className="h-4 bg-gray-600 rounded w-48 mb-2"></div>
                <div className="h-4 bg-gray-600 rounded w-32 mb-2"></div>
                <div className="space-y-1">
                  <div className="h-3 bg-gray-600 rounded w-full"></div>
                  <div className="h-3 bg-gray-600 rounded w-3/4"></div>
                </div>
              </div>
            </div>
          </section>

          {/* CV section skeleton */}
          <section className="max-w-[560px] w-full">
            <div className="h-6 sm:h-7 bg-gray-600 rounded w-32 mb-3"></div>
            <div className="border-[0.75px] border-light border-opacity-30 rounded p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-600 rounded"></div>
                <div>
                  <div className="h-3 bg-gray-600 rounded w-24 mb-1"></div>
                  <div className="h-3 bg-gray-600 rounded w-16"></div>
                </div>
              </div>
              <div className="h-6 bg-gray-600 rounded w-20"></div>
            </div>
          </section>

          {/* Reviews section skeleton */}
          <section className="max-w-[560px] w-full">
            <div className="h-6 sm:h-7 bg-gray-600 rounded w-32 mb-3"></div>
            <div className="border-[0.75px] border-light rounded-lg border-opacity-30 p-6">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 rounded-full bg-gray-600"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-600 rounded w-24 mb-1"></div>
                  <div className="h-3 bg-gray-600 rounded w-20"></div>
                </div>
                <div className="h-3 bg-gray-600 rounded w-16"></div>
              </div>
              <div className="space-y-2 py-4">
                <div className="h-4 bg-gray-600 rounded w-full"></div>
                <div className="h-4 bg-gray-600 rounded w-3/4"></div>
              </div>
              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-4 sm:w-5 h-4 sm:h-5 bg-gray-600 rounded"
                  ></div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <div className="flex flex-row sm:flex-col gap-6 justify-between flex-wrap">
          {/* Contact Information skeleton */}
          <section>
            <div className="h-6 sm:h-7 lg:h-8 bg-gray-600 rounded w-32 mb-4"></div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-600 rounded"></div>
                <div className="h-4 bg-gray-600 rounded w-32"></div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-600 rounded"></div>
                <div className="h-4 bg-gray-600 rounded w-40"></div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-600 rounded"></div>
                <div className="h-4 bg-gray-600 rounded w-36"></div>
              </div>
            </div>
          </section>

          {/* Language skeleton */}
          <section>
            <div className="h-6 sm:h-7 lg:h-8 bg-gray-600 rounded w-20 mb-4"></div>
            <div className="flex gap-2">
              <div className="h-4 bg-gray-600 rounded w-16"></div>
              <div className="h-4 bg-gray-600 rounded w-16"></div>
              <div className="h-4 bg-gray-600 rounded w-16"></div>
            </div>
          </section>

          {/* Skills skeleton */}
          <section>
            <div className="h-6 sm:h-7 lg:h-8 bg-gray-600 rounded w-16 mb-4"></div>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-gray-600 rounded"></div>
                <div className="h-4 bg-gray-600 rounded w-20"></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-gray-600 rounded"></div>
                <div className="h-4 bg-gray-600 rounded w-24"></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-gray-600 rounded"></div>
                <div className="h-4 bg-gray-600 rounded w-28"></div>
              </div>
            </div>
          </section>

          {/* Certifications skeleton */}
          <section>
            <div className="h-6 sm:h-7 lg:h-8 bg-gray-600 rounded w-28 mb-4"></div>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-gray-600 rounded"></div>
                <div className="h-4 bg-gray-600 rounded w-32"></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-gray-600 rounded"></div>
                <div className="h-4 bg-gray-600 rounded w-36"></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-gray-600 rounded"></div>
                <div className="h-4 bg-gray-600 rounded w-40"></div>
              </div>
            </div>
          </section>

          {/* Social Media skeleton */}
          <section>
            <div className="h-6 sm:h-7 lg:h-8 bg-gray-600 rounded w-32 mb-4"></div>
            <div className="flex gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-6 h-6 bg-gray-600 rounded"></div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default FreelancerDetailsSkeleton;
