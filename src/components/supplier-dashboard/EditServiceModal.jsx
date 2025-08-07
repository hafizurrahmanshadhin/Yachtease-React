import editIcon from '@/assets/edit-icon.svg';
import { useEditService } from '@/hook/supplier-service.hook';
import { useEffect, useState } from 'react';
import { Controller } from 'react-hook-form';
import { BsCloudUpload } from 'react-icons/bs';
import deleteButton from '../../assets/delete.svg';
import PostSuccessfulModal from '../PostSuccessfulModal';

function EditServiceModal({ service }) {
  const {
    form,
    open,
    setOpen,
    mutate: editService,
    isPending,
  } = useEditService();
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = form;
  const [preview, setPreview] = useState();
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    form.reset(service);
    setPreview(service?.latest_image?.url);
  }, [service]);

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
    editService({
      slug: service.slug,
      payload: { ...data, service_images: [data?.service_images] },
    });
  };

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="cursor-pointer flex items-center py-2 gap-2"
      >
        <img src={editIcon} alt="icon" />
        <p className="text-sm sm:text-base font-medium leading-6">
          Edit Services
        </p>
      </div>
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#071218] bg-opacity-50 z-[200] text-light">
          <PostSuccessfulModal width="max-w-[900px]">
            <>
              <div className="flex items-center justify-between py-4 mb-6 p-4 sm:p-6">
                <h1 className="text-xl sm:text-2xl font-semibold leading-[30px]">
                  Edit Services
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
                      name="service_images"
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
                        <p className="text-gray-400">Upload Service Image</p>
                      </>
                    )}
                  </label>
                  {errors.service_images && (
                    <p className="text-red-400 text-sm text-left">
                      {errors.service_images.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-4 w-full">
                  {/* Service Name */}
                  <div className="flex flex-col gap-2 w-full">
                    <label
                      htmlFor="service_name"
                      className="text-left text-sm sm:text-base"
                    >
                      Services Name
                    </label>
                    <input
                      {...register('service_name', {
                        required: 'Enter Service Name',
                      })}
                      type="text"
                      id="service_name"
                      placeholder="Enter service name"
                      className="px-3 py-4 bg-[#071218] border border-white border-opacity-40 rounded-[4px] text-light outline-none"
                    />
                    {errors.service_name && (
                      <p className="text-red-400 text-sm text-left">
                        {errors.service_name.message}
                      </p>
                    )}
                  </div>

                  {/* Price Input */}
                  <div className="flex flex-col gap-2 w-full">
                    <label
                      htmlFor="description"
                      className="text-left text-sm sm:text-base"
                    >
                      Description
                    </label>
                    <textarea
                      {...register('description', {
                        required: 'Description is required',
                      })}
                      type="text"
                      id="description"
                      rows={6}
                      placeholder="Describe the service...."
                      className="px-3 py-4 bg-[#071218] border border-white border-opacity-40 rounded-[4px] text-light outline-none"
                    />
                    {errors.description && (
                      <p className="text-red-400 text-sm text-left">
                        {errors.description.message}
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
                        {isPending ? 'Updating..' : 'Edit'}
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

export default EditServiceModal;
