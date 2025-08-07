import AdventureCTA from '@/components/home/AdventureCTA';
import ArticleCard from '@/components/shared/ArticleCard';
import { useGetBlogList, useGetSingleBlog } from '@/hook/blog.hook';
import { useParams } from 'react-router';

const BlogDetails = () => {
  const { id } = useParams();

  const { data } = useGetSingleBlog(id);
  const { data: allBlogs, isLoading } = useGetBlogList();

  console.log(data?.data);

  const currentBlog = data?.data;
  return (
    <section className="container overflow-hidden">
      <div className="mt-6 sm:mt-8 md:mt-10 lg:mt-[60px] max-w-[768px] w-full mx-auto space-y-6">
        <h1 className="text-center text-[36px] md:text-[48px] lg:text-[56px] font-bold leading-[110%] text-light mb-6">
          {currentBlog?.title}
        </h1>
        <p className="font-Inter text-base text-[#B5BCC1] leading-[150%] font-medium text-center">
          Blogger X l November 8, 2021
        </p>
      </div>

      <div className="w-full max-h-[512px] overflow-hidden mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-16 rounded-[24px]">
        <img
          className="w-full h-full object-cover"
          src={currentBlog?.images[0]?.url}
          alt="image"
        />
      </div>

      <div className="section-gap">
        <h1 className="text-[#FFF] text-[48px] font-bold leading-[120%] mb-[23px]">
          {currentBlog?.title}
        </h1>

        <div
          dangerouslySetInnerHTML={{ __html: currentBlog?.title }}
          className="text-white font-Poppins"
        ></div>
      </div>

      <div className="section-gap">
        <h2 className="section-title font-bold leading-[110%] text-light">
          Similar Post
        </h2>

        <div className="mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-[60px] grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {isLoading ? (
            <div className="flex items-center justify-center py-10">
              <p>Loading...</p>
            </div>
          ) : (
            <>
              {allBlogs?.map((item) => (
                <ArticleCard key={item.id} blog={item} />
              ))}
            </>
          )}
        </div>
      </div>

      <AdventureCTA
        title="Check Out Our Exclusive Founders’ Deal. Lock in Lifetime Access."
        para="Details On Our Pricing Page."
      />
    </section>
  );
};

export default BlogDetails;
