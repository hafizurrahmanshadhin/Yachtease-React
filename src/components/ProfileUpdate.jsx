import { useGetLanguageList } from '@/hook/lists.hook';
import { useEffect, useState } from 'react';
import { Controller } from 'react-hook-form';
import { z } from 'zod';
import profile from '../assets/account-profile.svg';
import deleteButton from '../assets/delete.svg';
import editButton from '../assets/edit.svg';
import imageIcon from '../assets/image-icon.svg';
import { useUpdateYachtProfile } from '../hook/yacht-profile.hook';
import PostSuccessfulModal from './PostSuccessfulModal';
import LocationSearchInput from './shared/LocationSearchInput';

function ProfileUpdate() {
  const {
    form,
    mutate: updateProfile,
    isPending,
    open,
    setOpen,
  } = useUpdateYachtProfile();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = form;

  const [preview, setPreview] = useState(profile);
  const { data: languageOptions, isLoading: isLanguageLoading } =
    useGetLanguageList();

  const onSubmit = (data) => {
    updateProfile({
      ...data,
      avatar: typeof data?.avatar === 'string' ? null : data?.avatar,
      languages: data?.languages?.map(Number).filter((item) => !!item),
    });
  };

  useEffect(() => {
    const avatar = form.watch('avatar');
    if (avatar && z.string().url().safeParse(avatar).success) {
      setPreview(avatar);
    }
  }, []);

  return (
    <>
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => setOpen(true)}
      >
        <img src={editButton} alt="icon" className="w-5 h-5" />
        <p className="text-xs leading-4">Edit</p>
      </div>
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#071218] bg-opacity-50 z-[200] transform transition-all ease-out duration-300">
          <PostSuccessfulModal>
            <div>
              <div className="flex items-center justify-between py-4 mb-6">
                <h1 className="text-xl sm:text-2xl font-semibold leading-9">
                  Edit Profile
                </h1>
                <img
                  src={deleteButton}
                  alt="Close"
                  className="cursor-pointer w-4 sm:w-5 lg:w-6 h-4 sm:h-5 lg:h-6"
                  onClick={() => setOpen(false)}
                />
              </div>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-6 text-center mb-4 w-full"
              >
                {/* Avatar */}
                <label className="cursor-pointer border rounded-full border-light w-20 h-20 flex items-center justify-center relative mx-auto">
                  <Controller
                    name="avatar"
                    control={form.control}
                    render={({ field }) => (
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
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
                  <img
                    src={preview}
                    alt="icon"
                    className="opacity-40 w-full h-full rounded-full absolute"
                  />
                  <img
                    src={imageIcon}
                    alt="icon"
                    className="flex items-center justify-center"
                  />
                </label>
                {errors?.avatar?.message && (
                  <p className="text-red-400">{errors?.avatar?.message}</p>
                )}

                {/* Name Input */}
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* First Name */}
                  <div className="flex flex-col gap-2 w-full">
                    <label
                      htmlFor="name"
                      className="text-left text-base leading-6"
                    >
                      First Name
                    </label>

                    <input
                      {...register('first_name')}
                      type="text"
                      id="first_name"
                      placeholder="Enter your first name"
                      className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                    />
                    {errors?.first_name?.message && (
                      <p className="text-red-400 text-left">
                        {errors?.first_name?.message}
                      </p>
                    )}
                  </div>
                  {/* Last Name */}
                  <div className="flex flex-col gap-2 w-full">
                    <label
                      htmlFor="name"
                      className="text-left text-base leading-6"
                    >
                      Last Name
                    </label>
                    <input
                      {...register('last_name')}
                      type="text"
                      id="last_name"
                      placeholder="Enter your first name"
                      className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                    />
                    {errors?.last_name?.message && (
                      <p className="text-red-400 text-left">
                        {errors?.last_name?.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Location */}
                <LocationSearchInput name="location" form={form} />

                <div className="flex flex-col gap-2 w-full">
                  <label
                    htmlFor="phone_number"
                    className="text-left text-base leading-6"
                  >
                    Number
                  </label>
                  <input
                    {...register('phone_number', {
                      required: 'Phone number is required',
                      min: {
                        value: 0,
                        message: 'Negative numbers are not allowed',
                      },
                    })}
                    type="number"
                    id="phone_number"
                    placeholder="Enter your number"
                    min="0"
                    onKeyDown={(e) => {
                      if (e.key === '-' || e.key === 'e' || e.key === '+') {
                        e.preventDefault();
                      }
                    }}
                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                  />
                  {errors?.phone_number?.message && (
                    <p className="text-red-400 text-left">
                      {errors.phone_number.message}
                    </p>
                  )}
                </div>

                {/* Language Selector (Single Select) */}
                <div className="flex flex-col gap-2 w-full">
                  <label className="text-left text-base leading-6">
                    Language
                  </label>
                  <div className="flex space-x-6">
                    {isLanguageLoading ? (
                      // Loading skeleton
                      <div className="flex space-x-6">
                        <div className="animate-pulse flex items-center space-x-2">
                          <div className="w-4 sm:w-5 h-4 sm:h-5 bg-gray-700 rounded-sm"></div>
                          <div className="w-16 h-4 bg-gray-700 rounded"></div>
                        </div>
                        <div className="animate-pulse flex items-center space-x-2">
                          <div className="w-4 sm:w-5 h-4 sm:h-5 bg-gray-700 rounded-sm"></div>
                          <div className="w-16 h-4 bg-gray-700 rounded"></div>
                        </div>
                        <div className="animate-pulse flex items-center space-x-2">
                          <div className="w-4 sm:w-5 h-4 sm:h-5 bg-gray-700 rounded-sm"></div>
                          <div className="w-16 h-4 bg-gray-700 rounded"></div>
                        </div>
                      </div>
                    ) : (
                      languageOptions.map((language, index) => (
                        <label
                          key={language.value}
                          className="flex items-center space-x-2 cursor-pointer"
                        >
                          <Controller
                            name={`languages`}
                            control={control}
                            defaultValue=""
                            render={({ field }) => (
                              <>
                                <input
                                  type="checkbox"
                                  //   value={language.value}
                                  checked={field.value?.includes(
                                    language.value
                                  )}
                                  onChange={() => {
                                    if (
                                      !field.value?.includes(language.value)
                                    ) {
                                      field.onChange([
                                        ...field.value,
                                        language.value,
                                      ]);
                                    } else {
                                      field.onChange(
                                        field.value?.filter(
                                          (value) => value != language.value
                                        )
                                      );
                                    }
                                  }}
                                  className="hidden"
                                />
                                <div
                                  className={`w-4 sm:w-5 h-4 sm:h-5 border-2 ${
                                    field.value?.includes(language.value)
                                      ? 'border-[#F9FD9E]'
                                      : 'border-white'
                                  } rounded-sm flex items-center justify-center transition-all`}
                                >
                                  {field.value?.includes(language.value) && (
                                    <div className="w-3 h-3 bg-[#F9FD9E] rounded-sm"></div>
                                  )}
                                </div>
                                <span className="text-white text-sm">
                                  {language.label}
                                </span>
                              </>
                            )}
                          />
                        </label>
                      ))
                    )}
                    {errors?.languages?.message && (
                      <p className="text-red-400 text-left">
                        {errors?.languages?.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 w-full">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="btn border border-[#B5BCC1] border-opacity-35 w-full sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded flex items-center justify-center text-white text-base"
                  >
                    <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6">
                      Cancel
                    </p>
                  </button>
                  <button
                    type="submit"
                    disabled={isPending}
                    className="btn bg-[#F9FD9E] w-full sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded flex items-center justify-center text-[#0F2836] text-base"
                  >
                    <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6">
                      {isPending ? 'Updating...' : 'Update'}
                    </p>
                  </button>
                </div>
              </form>
            </div>
          </PostSuccessfulModal>
        </div>
      )}
    </>
  );
}

export default ProfileUpdate;
