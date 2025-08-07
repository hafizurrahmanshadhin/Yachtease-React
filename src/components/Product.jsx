import { useAuth } from '@/hook/auth.hook';
import { addToCart } from '@/redux/features/cartSlice';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import deleteButton from '../assets/delete.svg';
import minusButton from '../assets/minus.svg';
import successfulIcon from '../assets/successful-icon.svg';
import plusButton from '../assets/white-plus.svg';
import PostSuccessfulModal from './PostSuccessfulModal';

function Product({ product }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const { user } = useAuth();

  const dispatch = useDispatch();

  const handleAddToCart = () => {
    console.log({ ...product, quantity, user_id: user?.id });
    dispatch(addToCart({ ...product, quantity, user_id: user?.id }));
    setShowSuccess(true);
  };

  const handleCloseModal = () => {
    setShowSuccess(false);
  };

  // useEffect(() => {
  //         window.scrollTo(0, 0);
  // }, []);

  const handleBuyNow = () => {
    console.log({ ...product, quantity, user_id: user?.id });
    dispatch(addToCart({ ...product, quantity, user_id: user?.id }));
    navigate('/dashboard/yacht/checkout');
  };

  return (
    <div className="bg-[rgba(15, 40, 54, 0.40)] p-2 sm:p-4 lg:p-6 rounded  text-white flex flex-col sm:flex-row justify-between gap-12 sm:gap-6 w-full">
      {showSuccess ? (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60 transform transition-all ease-out  duration-300">
          <PostSuccessfulModal>
            <div className="flex justify-end">
              <img
                src={deleteButton}
                alt="Close"
                className="cursor-pointer"
                onClick={handleCloseModal}
              />
            </div>
            <div className="flex items-center gap-6 text-center mb-4">
              <img src={successfulIcon} alt="icon" />
              <h1 className="text-xl leading-6 text-primary">
                Added To cart Successfully
              </h1>
            </div>
          </PostSuccessfulModal>
        </div>
      ) : (
        <>
          <div className="mx-auto basis-1/2 flex flex-col gap-3">
            <div className="group cursor-pointer bg-[#0F2836] bg-opacity-40 p-2 sm:p-4 lg:p-6 rounded-lg aspect-[5/4] overflow-hidden w-full">
              <img
                src={selectedImage ? selectedImage : product?.images[0]?.url}
                alt=""
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              {product?.images?.map((image, idx) => (
                <div
                  key={idx}
                  className="aspect-square cursor-pointer basis-1/4 bg-[#0F2836] bg-opacity-40 rounded-md sm:rounded-lg p-2 h-full flex items-center justify-center"
                  onClick={() => setSelectedImage(image.url)}
                >
                  <img
                    src={image.url}
                    alt=""
                    className="w-full h-full object-cover rounded-md"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6 basis-1/2 sm:px-4">
            <div className="flex items-center justify-between">
              <h2 className="font-poppins text-2xl font-medium leading-9">
                {product?.product_name}
              </h2>
              <p className="font-poppins text-base font-semibold leading-6">
                ${product?.price}
              </p>
            </div>
            <p className="text-[#FFF] text-opacity-80 font-poppins text-lg font-normal leading-[26px]">
              {product?.about}
            </p>
            <div className="flex flex-col gap-3">
              <p className="text-[#FFF] font-poppins text-xs font-medium leading-6 tracking-[0.6px] uppercase">
                Quantity
              </p>
              <div className="py-3 px-5 bg-[#0F2836] bg-opacity-40 rounded-lg flex items-center justify-between gap-4 w-max">
                <img
                  src={minusButton}
                  alt=""
                  className="cursor-pointer shrink-0"
                  onClick={() => {
                    if (quantity > 1) {
                      setQuantity(quantity - 1);
                    }
                  }}
                />
                <p className="">{quantity}</p>
                <img
                  src={plusButton}
                  alt=""
                  className="cursor-pointer shrink-0"
                  onClick={() => {
                    setQuantity(quantity + 1);
                  }}
                />
              </div>
            </div>
            <div className="flex items-center gap-3 max-width-[60%] w-full">
              <button
                onClick={handleBuyNow}
                className="btn bg-[#4D8CFE] w-full sm:w-max px-6 py-2 lg:py-3 gap-2 lg:gap-3 rounded flex items-center justify-center text-white text-base font-medium"
              >
                <p className="text-xs sm:text-sm lg:text-base font-poppins font-semibold leading-6">
                  Buy Now
                </p>
              </button>
              <button
                onClick={handleAddToCart}
                className="btn bg-[#F9FD9E] w-full sm:w-max px-6 py-2 lg:py-3 gap-2 lg:gap-3 rounded flex items-center justify-center text-[#0F2836] text-base font-medium"
              >
                <p className="text-xs sm:text-sm lg:text-base font-poppins font-semibold leading-6">
                  Add to Cart
                </p>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Product;
