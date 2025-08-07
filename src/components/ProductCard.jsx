import { useNavigate } from "react-router";
import productImage from "../assets/productImage.svg";
import starIcon from "../assets/star.svg";
import React from "react";

function ProductCard({ product }) {
  console.log(product);

  const navigate = useNavigate();
  const handleClick = () => {
    navigate(
      `/dashboard/yacht/suppliers/supplier-details/product-details/${product.slug}`
    );
  };

  return (
    <div
      onClick={handleClick}
      className="group cursor-pointer flex-1 aspect-[333/393] p-4 sm:p-6 rounded border-[0.75px] border-light border-opacity-30 text-white flex flex-col gap-2 sm:gap-6  justify-around relative"
    >
      <button className="text-yellow-400 absolute top-4 right-4">
        <span>
          {product?.status === "active" ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M21 8.25C21 5.765 18.901 3.75 16.312 3.75C14.377 3.75 12.715 4.876 12 6.483C11.285 4.876 9.623 3.75 7.687 3.75C5.1 3.75 3 5.765 3 8.25C3 15.47 12 20.25 12 20.25C12 20.25 21 15.47 21 8.25Z"
                stroke="#F9FD9E"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M21 8.25C21 5.765 18.901 3.75 16.312 3.75C14.377 3.75 12.715 4.876 12 6.483C11.285 4.876 9.623 3.75 7.687 3.75C5.1 3.75 3 5.765 3 8.25C3 15.47 12 20.25 12 20.25C12 20.25 21 15.47 21 8.25Z"
                fill="#F9FD9E"
              />
            </svg>
          )}
        </span>
      </button>
      <div className="mx-auto">
        <img
          src={product?.images[0]?.url || productImage}
          alt=""
          className="group-hover:scale-110 transition-transform"
        />
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <h3>{product?.product_name}</h3>
          <p>${product?.price}</p>
        </div>
        <div className="flex items-center gap-1.5 w-3 sm:w-4 h-3 sm:h-4">
          {[...Array(5)].map((_, i) => (
            <img key={i} src={starIcon} alt="icon" className="w-full h-full" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default React.memo(ProductCard);
