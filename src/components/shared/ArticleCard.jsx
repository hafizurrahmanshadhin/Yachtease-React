import { htmlToPlainText } from "@/lib/utils";
import { Link } from "react-router";

const ArticleCard = ({ blog }) => {
  const content = htmlToPlainText(blog?.content);

  return (
    <div
      className="rounded-[10px] bg-[#0A1318] px-6 pt-8 pb-5 flex flex-col gap-6 md:gap-7"
      data-aos="zoom-out"
    >
      <div className="rounded-md md:rounded-lg xl:rounded-[10px] w-full max-h-[203px] overflow-hidden">
        <img
          className="w-full h-full object-cover"
          src={blog?.images?.[0]?.url}
          alt="article image"
        />
      </div>
      <div className="flex flex-col justify-between flex-1 gap-4">
        <div>
          <h3 className="font-Inter text-lg font-semibold leading-6 text-light mb-2.5">
            {blog?.title}
          </h3>
          <p className="font-Inter text-base font-light leading-6 text-[#f2f3f3cc] truncate">
            {content}
          </p>
        </div>

        <Link
          to={`/blog/${blog?.slug}`}
          className="btn flex items-center gap-2.5 p-0 text-sm md:text-base font-Inter leading-6 text-light"
        >
          Learn More
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="19"
            height="19"
            viewBox="0 0 19 19"
            fill="none"
          >
            <path
              d="M6.73394 3.86671C6.57823 3.86382 6.42547 3.9094 6.2968 3.99714C6.16813 4.08489 6.06991 4.21046 6.01574 4.35647C5.96157 4.50249 5.95412 4.66173 5.99442 4.81216C6.03473 4.9626 6.1208 5.09678 6.24071 5.19616L10.83 9.12497L6.23788 13.0538C6.15398 13.115 6.08368 13.1928 6.0314 13.2825C5.97912 13.3722 5.946 13.4718 5.93413 13.5749C5.92226 13.6781 5.93189 13.7825 5.96243 13.8818C5.99297 13.981 6.04374 14.0728 6.11155 14.1514C6.17936 14.23 6.26272 14.2937 6.35639 14.3385C6.45006 14.3833 6.55199 14.4082 6.65575 14.4116C6.75951 14.415 6.86285 14.3968 6.95925 14.3583C7.05565 14.3198 7.14302 14.2617 7.21583 14.1877L12.4656 9.70041C12.5482 9.62989 12.6144 9.54231 12.6599 9.4437C12.7054 9.34509 12.7289 9.2378 12.7289 9.12923C12.7289 9.02065 12.7054 8.91336 12.6599 8.81475C12.6144 8.71615 12.5482 8.62856 12.4656 8.55804L7.21583 4.05663C7.0828 3.93819 6.91201 3.87088 6.73394 3.86671Z"
              fill="#DBDFE1"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default ArticleCard;
