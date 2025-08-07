import { useGetBlogList } from '@/hook/blog.hook';
import ArticleCard from '../shared/ArticleCard';
import ArticleCardSkeleton from '../shared/ArticleCardSkeleton';

const LatestArticles = () => {
  const { data: blogs, isLoading } = useGetBlogList({ page: 1, per_page: 12 });

  return (
    <section className="section-gap">
      <div className="container overflow-hidden">
        <h2
          className="section-title max-w-[352px] w-full mx-auto"
          data-aos="zoom-out"
        >
          Our Latest{' '}
          <span className="highlight text-shadow-custom">Articles</span>
        </h2>

        <div className="mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-[60px] grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {isLoading ? (
            // Show 12 skeleton cards while loading
            Array.from({ length: 12 }).map((_, index) => (
              <ArticleCardSkeleton key={index} />
            ))
          ) : blogs && blogs.length > 0 ? (
            // Show actual blog cards
            blogs.map((blog, index) => (
              <ArticleCard key={blog.id} blog={blog} index={index} />
            ))
          ) : (
            // Show coming soon placeholder
            <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
              <div className="w-24 h-24 bg-gray-700 rounded-full mb-6 flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-light mb-2">
                Articles Coming Soon
              </h3>
              <p className="text-[#f2f3f3cc] max-w-md">
                We're working on some amazing content for you. Check back soon
                for the latest articles and insights.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default LatestArticles;
