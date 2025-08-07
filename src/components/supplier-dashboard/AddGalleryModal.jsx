import plusIcon from '@/assets/plus.svg';
import { useAddGallery } from '@/hook/supplier-gallery.hook';
import { useState } from 'react';
import { Controller } from 'react-hook-form';
import { BsCloudUpload } from 'react-icons/bs';
import deleteButton from '../../assets/delete.svg';
import PostSuccessfulModal from '../PostSuccessfulModal';

function AddGalleryModal() {
  const {
    form,
    open,
    setOpen,
    mutate: addGallery,
    isPending,
  } = useAddGallery();
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = form;
  const [preview, setPreview] = useState();
  const [dragActive, setDragActive] = useState(false);

  // Handle drag and drop
  const handleDrop = (event) => {
    event.preventDefault();
    setDragActive(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      setValue('service_images', file);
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
    addGallery({ gallery_image: data?.gallery_image });
  };

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="btn w-max justify-center flex items-center px-3 lg:px-5 py-2 lg:py-3.5 gap-2 lg:gap-3 bg-primary text-base text-[#of2836] font-medium rounded border border-white border-opacity-30 cursor-pointer"
      >
        {' '}
        <img src={plusIcon} alt="icon" className="w-4 sm:w-6 h-4 sm:h-6" />
        <p className="text-xs sm:text-sm lg:text-base">Add Gallery</p>
      </div>
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#071218] bg-opacity-50 z-[200] text-light">
          <PostSuccessfulModal width="max-w-[900px]">
            <>
              <div className="flex items-center justify-between py-4 mb-6 p-4 sm:p-6">
                <h1 className="text-xl sm:text-2xl font-semibold leading-[30px]">
                  Add Gallery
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
                className="flex justify-between flex-col gap-6 text-center mb-4 w-full p-4 sm:p-6"
              >
                {/* Gallery Image */}
                <div className="w-full max-w-md mx-auto">
                  <label
                    className={`w-full aspect-square border rounded-[4px] p-6 text-center flex flex-col items-center justify-center cursor-pointer border-white border-opacity-40 outline-none 
                ${
                  dragActive ? 'bg-opacity-10' : 'border-dashed'
                } bg-opacity-5 bg-white hover:border-gray-300`}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                  >
                    <Controller
                      name="gallery_image"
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
                          alt="Gallery Image"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <>
                        <BsCloudUpload className="text-gray-400 text-3xl mb-2" />
                        <p className="text-gray-400">Upload Gallery Image</p>
                      </>
                    )}
                  </label>
                  {errors.gallery_image && (
                    <p className="text-red-400 text-sm text-left">
                      {errors.gallery_image.message}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-4 w-full max-w-xl mx-auto">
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
                        {isPending ? 'Adding..' : 'Add'}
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

export default AddGalleryModal;
