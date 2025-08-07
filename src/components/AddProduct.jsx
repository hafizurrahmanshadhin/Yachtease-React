import React, { useState } from "react";
import { useForm } from "react-hook-form";
import PostSuccessfulModal from "./PostSuccessfulModal";
import deleteButton from "../assets/delete.svg";
import { BsCloudUpload } from "react-icons/bs";

function AddProduct({ onClose, title }) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm();

  const [dragActive, setDragActive] = useState(false);
  const file = watch("product");

  // Handle file input change
  const handleFileChange = (event) => {
    const uploadedFile = event.target.files[0];
    if (uploadedFile) {
      setValue("product", uploadedFile);
    }
  };

  // Handle drag and drop
  const handleDrop = (event) => {
    event.preventDefault();
    setDragActive(false);
    const droppedFile = event.dataTransfer.files[0];
    if (droppedFile) {
      setValue("product", droppedFile);
    }
  };

  // Form submission
  const onSubmit = (data) => {
    console.log("Product Added:", {
      name: data.name,
      price: data.price,
      quantity: data.quantity,
      product: data.product ? data.product.name : "No file uploaded",
    });
    alert("Application Submitted Successfully!");
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#071218] bg-opacity-50 z-[200] text-light">
      <PostSuccessfulModal width="max-w-[900px]">
        <>
          <div className="flex items-center justify-between py-4 mb-6 p-4 sm:p-6">
            <h1 className="text-xl sm:text-2xl font-semibold leading-[30px]">{title}</h1>
            <img
              src={deleteButton}
              alt="Close"
              className="cursor-pointer w-5 sm:w-6 h-5 sm:h-6"
              onClick={onClose}
            />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex justify-between lg:flex-row flex-col gap-6 text-center mb-4 w-full p-4 sm:p-6">
            {/* Product Upload */}
            <div className="w-full">
              <label
                className={`h-full w-full border rounded-[4px] p-6 text-center flex flex-col items-center justify-center cursor-pointer border-white border-opacity-40 outline-none 
                ${dragActive ? "bg-opacity-10" : "border-dashed"} bg-opacity-5 bg-white hover:border-gray-300`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  accept="image/jpeg, image/png, image/jpg"
                  className="hidden"
                  {...register("product", {
                    required: "Product Image is required",
                    validate: {
                      validFileType: (file) =>
                        file?.type.startsWith("image/") ||
                        "Only JPG, JPEG, and PNG files are allowed",
                    },
                  })}
                  onChange={handleFileChange}
                />
                <BsCloudUpload className="text-gray-400 text-3xl mb-2" />
                {file ? <p className="text-white">{file.name}</p> : <p className="text-gray-400">Upload Product</p>}
              </label>
              {errors.product && <p className="text-red-400 text-sm text-left">{errors.product.message}</p>}
            </div>

            <div className="flex flex-col gap-4 w-full">
              {/* Name Input */}
              <div className="flex flex-col gap-2 w-full">
                <label htmlFor="name" className="text-left text-sm sm:text-base">Product Name</label>
                <input
                  {...register("name", { required: "Name is required" })}
                  type="text"
                  id="name"
                  placeholder="Enter product name"
                  className="px-3 py-4 bg-[#071218] border border-white border-opacity-40 rounded-[4px] text-light outline-none"
                />
                {errors.name && <p className="text-red-400 text-sm text-left">{errors.name.message}</p>}
              </div>

              {/* Price Input */}
              <div className="flex flex-col gap-2 w-full">
                <label htmlFor="price" className="text-left text-sm sm:text-base">Price</label>
                <input
                  {...register("price", { required: "Price is required" })}
                  type="number"
                  id="price"
                  placeholder="Enter product price"
                  className="px-3 py-4 bg-[#071218] border border-white border-opacity-40 rounded-[4px] text-light outline-none"
                />
                {errors.price && <p className="text-red-400 text-sm text-left">{errors.price.message}</p>}
              </div>

              {/* Quantity Input */}
              <div className="flex flex-col gap-2 w-full">
                <label htmlFor="quantity" className="text-left text-sm sm:text-base">Stock Quantity</label>
                <input
                  {...register("quantity", {
                    required: "Enter Length (e.g., 80 feet)",
                  })}
                  type="number"
                  id="quantity"
                  placeholder="Enter stock quantity"
                  className="px-3 py-4 bg-[#071218] border border-white border-opacity-40 rounded-[4px] text-light outline-none"
                />
                {errors.quantity && <p className="text-red-400 text-sm text-left">{errors.quantity.message}</p>}
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  className={`btn mt-4 py-3 px-6 rounded border border-light border-opacity-35 w-full font-medium flex items-center justify-center bg-[#050E13]`}
                  onClick={onClose}
                >
                  <p className="text-[#B5BCC1] text-xs sm:text-sm leading-5">Cancel</p>
                </button>
                <button
                  type="submit"
                  className={`btn mt-4 py-3 px-6 rounded w-full font-medium bg-[#F9FD9E] flex items-center justify-center`}
                >
                  <p className="text-[#0F2836] text-xs sm:text-sm leading-5">Add</p>
                </button>
              </div>
            </div>
          </form>
        </>
      </PostSuccessfulModal>
    </div>
  );
}

export default AddProduct;
