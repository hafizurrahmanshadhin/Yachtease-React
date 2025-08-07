import plusIcon from "@/assets/plus.svg";
import { useAddProduct } from "@/hook/supplier-product.hook";
import { useState } from "react";
import { Controller } from "react-hook-form";
import { BsCloudUpload } from "react-icons/bs";
import deleteButton from "../../assets/delete.svg";
import PostSuccessfulModal from "../PostSuccessfulModal";

function AddProductModal() {
  const {
    form,
    open,
    setOpen,
    mutate: addProduct,
    isPending,
    preview,
    setPreview,
  } = useAddProduct();
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = form;

  const [dragActive, setDragActive] = useState(false);

  // Handle drag and drop
  const handleDrop = (event) => {
    event.preventDefault();
    setDragActive(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      setValue("product_images", file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Form submission
  const onSubmit = (data) => {
    console.table(data);
    addProduct({ ...data, product_images: [data?.product_images] });
  };

  return (
    <>
      <div
        className="btn w-max justify-center flex items-center px-3 lg:px-5 py-2 lg:py-2.5 gap-2 lg:gap-3 bg-primary text-base text-[#of2836] font-medium rounded border border-white border-opacity-30 cursor-pointer"
        onClick={() => setOpen(true)}
      >
        {" "}
        <img src={plusIcon} alt="icon" className="w-4 sm:w-6 h-4 sm:h-6" />
        <p className="text-xs sm:text-sm lg:text-base">Add Product</p>
      </div>
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#071218] bg-opacity-50 z-[200] text-light">
          <PostSuccessfulModal width="max-w-[900px]">
            <>
              <div className="flex items-center justify-between py-4 mb-6 p-4 sm:p-6">
                <h1 className="text-xl sm:text-2xl font-semibold leading-[30px]">
                  Add Product
                </h1>
                <img
                  src={deleteButton}
                  alt="Close"
                  className="cursor-pointer w-5 sm:w-6 h-5 sm:h-6"
                  onClick={() => setOpen(false)}
                />
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex justify-between lg:flex-row flex-col gap-6 text-center mb-4 w-full p-4 sm:p-6"
              >
                {/* Service Image */}
                <div className="w-full">
                  <label
                    className={`w-full aspect-square border rounded-[4px] p-6 text-center flex flex-col items-center justify-center cursor-pointer border-white border-opacity-40 outline-none 
                ${
                  dragActive ? "bg-opacity-10" : "border-dashed"
                } bg-opacity-5 bg-white hover:border-gray-300`}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                  >
                    <Controller
                      name="product_images"
                      control={control}
                      render={({ field }) => (
                        <input
                          type="file"
                          accept="image/jpeg, image/png, image/jpg"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files[0];
                            field.onChange(file);
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setPreview(reader.result);
                            };
                            reader.readAsDataURL(file);
                          }}
                        />
                      )}
                    />
                    {preview ? (
                      <div className="size-full">
                        <img
                          src={preview}
                          alt="Service Image"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <>
                        <BsCloudUpload className="text-gray-400 text-3xl mb-2" />
                        <p className="text-gray-400">Upload Product Image</p>
                      </>
                    )}
                  </label>
                  {errors.product_images && (
                    <p className="text-red-400 text-sm text-left">
                      {errors.product_images.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-4 w-full">
                  {/* Name Input */}
                  <div className="flex flex-col gap-2 w-full">
                    <label
                      htmlFor="product_name"
                      className="text-left text-sm sm:text-base"
                    >
                      Product Name
                    </label>
                    <input
                      {...register("product_name", {
                        required: "Name is required",
                      })}
                      type="text"
                      id="product_name"
                      placeholder="Enter product name"
                      className="px-3 py-4 bg-[#071218] border border-white border-opacity-40 rounded-[4px] text-light outline-none"
                    />
                    {errors.product_name && (
                      <p className="text-red-400 text-sm text-left">
                        {errors.product_name.message}
                      </p>
                    )}
                  </div>

                  {/* Price Input */}
                  <div className="flex flex-col gap-2 w-full">
                    <label
                      htmlFor="price"
                      className="text-left text-sm sm:text-base"
                    >
                      Price
                    </label>
                    <input
                      {...register("price", { required: "Price is required" })}
                      type="number"
                      id="price"
                      placeholder="Enter product price"
                      min="0"
                      onKeyDown={(e) => {
                        if (e.key === "-" || e.key === "e" || e.key === "+") {
                          e.preventDefault();
                        }
                      }}
                      className="px-3 py-4 bg-[#071218] border border-white border-opacity-40 rounded-[4px] text-light outline-none"
                    />
                    {errors.price && (
                      <p className="text-red-400 text-sm text-left">
                        {errors.price.message}
                      </p>
                    )}
                  </div>

                  {/* Quantity Input */}
                  <div className="flex flex-col gap-2 w-full">
                    <label
                      htmlFor="quantity"
                      className="text-left text-sm sm:text-base"
                    >
                      Stock Quantity
                    </label>
                    <input
                      {...register("quantity", {
                        required: "Enter Length (e.g., 80 feet)",
                      })}
                      type="number"
                      id="quantity"
                      placeholder="Enter stock quantity"
                      min="0"
                      onKeyDown={(e) => {
                        if (e.key === "-" || e.key === "e" || e.key === "+") {
                          e.preventDefault();
                        }
                      }}
                      className="px-3 py-4 bg-[#071218] border border-white border-opacity-40 rounded-[4px] text-light outline-none"
                    />
                    {errors.quantity && (
                      <p className="text-red-400 text-sm text-left">
                        {errors.quantity.message}
                      </p>
                    )}
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center justify-between gap-4">
                    <button
                      type="button"
                      className={`btn mt-4 py-3 px-6 rounded border border-light border-opacity-35 w-full font-medium flex items-center justify-center bg-[#050E13]`}
                      onClick={() => setOpen(false)}
                    >
                      <p className="text-[#B5BCC1] text-xs sm:text-sm leading-5">
                        Cancel
                      </p>
                    </button>
                    <button
                      type="submit"
                      className={`btn mt-4 py-3 px-6 rounded w-full font-medium bg-[#F9FD9E] flex items-center justify-center`}
                    >
                      <p className="text-[#0F2836] text-xs sm:text-sm leading-5">
                        {isPending ? "Adding.." : "Add"}
                      </p>
                    </button>
                  </div>
                </div>
              </form>
            </>
          </PostSuccessfulModal>
        </div>
      )}
    </>
  );
}

export default AddProductModal;
