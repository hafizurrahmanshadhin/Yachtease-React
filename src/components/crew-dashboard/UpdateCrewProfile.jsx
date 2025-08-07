import { useGetLanguageList, useGetSkillList } from '@/hook/lists.hook';
import { Trash2Icon } from 'lucide-react';
import { Fragment, useEffect, useState } from 'react';
import { Controller } from 'react-hook-form';
import { BsCloudUpload } from 'react-icons/bs';
import { z } from 'zod';
import profile from '../../assets/account-profile.svg';
import deleteButton from '../../assets/delete.svg';
import editButton from '../../assets/edit.svg';
import imageIcon from '../../assets/image-icon.svg';
import { useUpdateCrewProfile } from '../../hook/crew-profile.hook';
import PostSuccessfulModal from '../PostSuccessfulModal';
import CreatableSelect from '../shared/form/CreatableSelect';
import LocationSearchInput from '../shared/LocationSearchInput';
import TextEditor from '../TextEditor';

function UpdateCrewProfile() {
  const {
    form,
    mutate: updateProfile,
    isPending,
    open,
    setOpen,
    experienceField,
  } = useUpdateCrewProfile();

  const { data: languageOptions, isLoading: isLanguageLoading } =
    useGetLanguageList();
  const { data: skillOptions, isLoading: isSkillsLoading } = useGetSkillList();

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = form;

  const { fields, append, remove } = experienceField;

  const [preview, setPreview] = useState(profile);

  useEffect(() => {
    const avatar = form.watch('avatar');
    if (avatar && z.string().url().safeParse(avatar).success) {
      setPreview(avatar);
    }
  }, []);

  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  // Handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
    form.setValue('cv_url', selectedFile);
  };

  // Handle file drop
  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
    }
  };

  const onSubmit = (data) => {
    console.log(
      data,
      'data',
      data?.languages?.map(Number).filter((item) => !!item)
    );

    const experiences =
      data?.experiences?.length === 1 &&
      !data?.experiences?.[0]?.company &&
      !data?.experiences?.[0]?.position &&
      !data?.experiences?.[0]?.from &&
      !data?.experiences?.[0]?.to &&
      !data?.experiences?.[0]?.about
        ? null
        : data?.experiences;

    updateProfile({
      ...data,
      avatar: typeof data?.avatar === 'object' ? data?.avatar : null,
      experiences,
      skills: data?.skills.map((item) => item.value),
      certifications: data?.certifications.map((item) => item.value),
      languages: data?.languages?.map(Number).filter((item) => !!item),
    });
  };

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
        <div className="fixed inset-0 h-screen overflow-y-auto bg-[#071218] bg-opacity-50 z-[200] transform transition-all ease-out duration-300 text-light">
          <PostSuccessfulModal
            onClick={(e) => e.stopPropagation()}
            className="items-start"
          >
            <div className="mb-4">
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
                  <p className="text-red-400 text-sm text-center">
                    {errors.avatar.message}
                  </p>
                )}

                {/* Name Input */}
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* First Name */}
                  <div className="flex flex-col gap-2 w-full">
                    <label
                      htmlFor="first_name"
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
                      <p className="text-red-400 text-sm text-left">
                        {errors.first_name.message}
                      </p>
                    )}
                  </div>
                  {/* Last Name */}
                  <div className="flex flex-col gap-2 w-full">
                    <label
                      htmlFor="last_name"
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
                      <p className="text-red-400 text-sm text-left">
                        {errors.last_name.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Designation and Location */}
                <div className="flex items-center justify-between sm:flex-row flex-col gap-4">
                  <div className="flex flex-col gap-2 w-full">
                    <label
                      htmlFor="designation"
                      className="text-left text-base leading-6"
                    >
                      Designation
                    </label>
                    <input
                      {...register('designation', {
                        required: 'Designation is required',
                      })}
                      type="text"
                      id="designation"
                      placeholder="Enter your designation"
                      className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                    />
                    {errors?.designation?.message && (
                      <p className="text-red-400 text-sm text-left">
                        {errors.designation.message}
                      </p>
                    )}
                  </div>
                  <LocationSearchInput name="location" form={form} />
                </div>

                {/* Phone Number and Email */}
                <div className="flex items-center justify-between sm:flex-row flex-col gap-4">
                  <div className="flex flex-col gap-2 w-full">
                    <label
                      htmlFor="phone_number"
                      className="text-left text-base leading-6"
                    >
                      Phone Number
                    </label>
                    <input
                      inputMode="numeric"
                      pattern="^[+0-9\s\-()]{7,20}$"
                      {...register('phone_number', {
                        required: 'Phone Number is required',
                        pattern: {
                          value: /^[+0-9\s\-()]{7,20}$/,
                          message: 'Please enter a valid phone number',
                        },
                      })}
                      onKeyDown={(e) => {
                        const allowedKeys = [
                          'Backspace',
                          'ArrowLeft',
                          'ArrowRight',
                          'Delete',
                          'Tab',
                          '+',
                          '-',
                          '(',
                          ')',
                        ];
                        const isNumber = e.key >= '0' && e.key <= '9';
                        if (!isNumber && !allowedKeys.includes(e.key)) {
                          e.preventDefault();
                        }
                      }}
                      type="tel"
                      id="phone_number"
                      placeholder="Enter your number"
                      className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                    />
                    {errors?.phone_number?.message && (
                      <p className="text-red-400 text-sm text-left">
                        {errors.phone_number.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* About */}
                <div className="flex flex-col gap-2 w-full">
                  <label
                    htmlFor="bio"
                    className="text-left text-base leading-6"
                  >
                    About
                  </label>
                  <textarea
                    {...register('bio', { required: 'About is required' })}
                    rows={3}
                    id="bio"
                    placeholder="Experienced Captain with over 10 years of experience navigating yachts in the Mediterranean and Caribbean. Skilled in navigation, safety procedures, and yacht maintenance."
                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px] placeholder:opacity-70"
                  />
                  {errors?.bio?.message && (
                    <p className="text-red-400 text-sm text-left">
                      {errors.bio.message}
                    </p>
                  )}
                </div>

                {/* Experience */}
                {fields.map((field, index) => (
                  <Fragment key={field.id}>
                    <div className="flex justify-between items-center gap-2">
                      <label
                        htmlFor="experiences"
                        className="text-left text-base leading-6"
                      >
                        Experience ({index + 1})
                      </label>
                      <div className="p-2 hover:bg-gray-800 rounded-full cursor-pointer">
                        <Trash2Icon
                          className="size-4 cursor-pointer"
                          onClick={() => remove(index)}
                        />
                      </div>
                    </div>
                    {/* Company Name and Position */}
                    <div className="flex justify-between sm:flex-row flex-col gap-4">
                      <div className="flex flex-col gap-2 w-full">
                        <label
                          htmlFor={`experiences.${index}.company`}
                          className="text-left text-base leading-6"
                        >
                          Company Name
                        </label>
                        <input
                          {...register(`experiences.${index}.company`)}
                          type="text"
                          id={`experiences.${index}.company`}
                          placeholder="Enter your company name"
                          className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                        />

                        {errors?.experiences?.[index]?.company?.message && (
                          <p className="text-red-400 text-sm text-left">
                            {errors?.experiences?.[index]?.company?.message}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col gap-2 w-full">
                        <label
                          htmlFor={`experiences.${index}.position`}
                          className="text-left text-base leading-6"
                        >
                          Position
                        </label>
                        <input
                          {...register(`experiences.${index}.position`)}
                          type="text"
                          id={`experiences.${index}.position`}
                          placeholder="Enter your position"
                          className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                        />
                        {errors?.experiences?.[index]?.position?.message && (
                          <p className="text-red-400 text-sm text-left">
                            {errors?.experiences?.[index]?.position?.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* From date & To date */}
                    <div className="flex items-center justify-between sm:flex-row flex-col gap-4">
                      <div className="flex flex-col gap-2 w-full items-start">
                        <label className="text-base font-medium leading-[21px] tracking-[-0.14px] text-light">
                          From
                        </label>
                        <label
                          className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px] relative flex items-center justify-between  border-white/40 opacity-60 w-full cursor-pointer"
                          onClick={(e) =>
                            e.currentTarget.querySelector('input').showPicker()
                          }
                        >
                          <input
                            type="date"
                            className="w-full bg-transparent border-none outline-none text-white placeholder-white/70 cursor-pointer"
                            style={{
                              colorScheme: 'dark',
                              WebkitAppearance: 'none',
                              MozAppearance: 'none',
                              appearance: 'none',
                            }}
                            {...form.register(`experiences.${index}.from`)}
                          />
                          <span className="absolute right-4 text-white cursor-pointer">
                            📅
                          </span>
                        </label>
                        {errors?.experiences?.[index]?.from?.message && (
                          <p className="text-red-400 text-sm text-left">
                            {errors?.experiences?.[index]?.from?.message}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col gap-2 w-full items-start">
                        <label className="text-base font-medium leading-[21px] tracking-[-0.14px] text-light">
                          To
                        </label>
                        <label
                          className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px] relative flex items-center justify-between  border-white/40 opacity-60 w-full cursor-pointer"
                          onClick={(e) =>
                            e.currentTarget.querySelector('input').showPicker()
                          }
                        >
                          <input
                            type="date"
                            className="w-full bg-transparent border-none outline-none text-white placeholder-white/70 cursor-pointer"
                            style={{
                              colorScheme: 'dark',
                              WebkitAppearance: 'none',
                              MozAppearance: 'none',
                              appearance: 'none',
                            }}
                            {...form.register(`experiences.${index}.to`)}
                          />
                          <span className="absolute right-4 text-white cursor-pointer">
                            📅
                          </span>
                        </label>
                        {errors?.experiences?.[index]?.to?.message && (
                          <p className="text-red-400 text-sm text-left">
                            {errors?.experiences?.[index]?.to?.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 w-full">
                      <label
                        htmlFor="experiences.${index}.about"
                        className="text-left text-base leading-6"
                      >
                        Description
                      </label>
                      <TextEditor
                        name={`experiences.${index}.about`}
                        form={form}
                      />
                      {errors?.experiences?.[index]?.about?.message && (
                        <p className="text-red-400 text-sm text-left">
                          {errors?.experiences?.[index]?.about?.message}
                        </p>
                      )}
                    </div>
                  </Fragment>
                ))}
                <div className="flex justify-end gap-3 w-full">
                  <button
                    type="button"
                    onClick={() => append()}
                    className="btn bg-secondaryDark text-light w-full sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded flex items-center justify-center text-base"
                  >
                    <p className="text-xs sm:text-sm lg:text-base font-poppins leading-6">
                      Add Experience
                    </p>
                  </button>
                </div>

                {/* Skills */}
                <div className="space-y-2 text-left">
                  <label className="text-base font-medium leading-[21px] tracking-[-0.14px] text-light">
                    Skills
                  </label>

                  <CreatableSelect
                    form={form}
                    name="skills"
                    placeholder="Select skills"
                    options={skillOptions}
                    disabled={isSkillsLoading}
                    isLoading={isSkillsLoading}
                  />
                </div>

                {/* Certifications */}
                <div className="space-y-2 text-left">
                  <label className="text-base font-medium leading-[21px] tracking-[-0.14px] text-light">
                    Certifications
                  </label>

                  <CreatableSelect
                    form={form}
                    name="certifications"
                    placeholder="Select certifications"
                    options={[]}
                  />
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

                {/* CV Upload */}
                <div className="flex flex-col gap-2 w-full">
                  <label
                    htmlFor="cv_url"
                    className="text-left text-sm sm:text-base"
                  >
                    CV
                  </label>
                  <label
                    className={`w-full border rounded-[4px] p-6 text-center flex justify-center gap-4 cursor-pointer border-white border-opacity-40 outline-none 
                                    ${
                                      dragActive
                                        ? 'bg-opacity-10'
                                        : 'border-dashed'
                                    } bg-opacity-5 bg-white hover:border-gray-300`}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                  >
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      {...register('cv_url', {
                        required: 'CV is required',
                        validate: {
                          validFileType: (fileList) => {
                            if (!fileList || fileList.length === 0)
                              return false;

                            const file = fileList[0];

                            // Check file extension
                            const allowedExtensions = ['.pdf', '.doc', '.docx'];
                            const fileExtension = file.name
                              .slice(file.name.lastIndexOf('.'))
                              .toLowerCase();

                            // Check MIME type
                            const allowedMimeTypes = [
                              'application/pdf',
                              'application/msword',
                              'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                            ];

                            return (
                              allowedExtensions.includes(fileExtension) ||
                              allowedMimeTypes.includes(file.type)
                            );
                          },
                        },
                      })}
                      onChange={handleFileChange}
                    />
                    <BsCloudUpload className="text-gray-400 text-3xl mb-2" />
                    {file ? (
                      <p className="text-white">{file.name}</p>
                    ) : (
                      <p className="text-gray-400">Upload CV</p>
                    )}
                  </label>
                  {errors?.cv_url?.message && (
                    <p className="text-red-400 text-sm text-left">
                      {errors.cv_url.message}
                    </p>
                  )}
                </div>

                {/* Social Media Links */}
                <div className="flex items-center justify-between sm:flex-row flex-col gap-4">
                  <div className="flex flex-col gap-2 w-full">
                    <label
                      htmlFor="facebook"
                      className="text-left text-base leading-6"
                    >
                      Facebook
                    </label>
                    <input
                      {...register('facebook')}
                      type="text"
                      id="facebook"
                      placeholder="Enter your Facebook profile URL"
                      className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                    />
                    {errors?.facebook?.message && (
                      <p className="text-red-400 text-sm text-left">
                        {errors.facebook.message}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <label
                      htmlFor="instagram"
                      className="text-left text-base leading-6"
                    >
                      Instagram
                    </label>
                    <input
                      {...register('instagram')}
                      type="text"
                      id="instagram"
                      placeholder="Enter your Instagram profile URL"
                      className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                    />
                    {errors?.instagram?.message && (
                      <p className="text-red-400 text-sm text-left">
                        {errors.instagram.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:flex-row flex-col gap-4">
                  <div className="flex flex-col gap-2 w-full">
                    <label
                      htmlFor="youtube"
                      className="text-left text-base leading-6"
                    >
                      Youtube
                    </label>
                    <input
                      {...register('youtube')}
                      type="text"
                      id="youtube"
                      placeholder="Enter your Youtube profile URL"
                      className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                    />
                    {errors?.youtube?.message && (
                      <p className="text-red-400 text-sm text-left">
                        {errors.youtube.message}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <label
                      htmlFor="linkedin"
                      className="text-left text-base leading-6"
                    >
                      Linkedin
                    </label>
                    <input
                      {...register('linkedin')}
                      type="text"
                      id="linkedin"
                      placeholder="Enter your Linkedin profile URL"
                      className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                    />
                    {errors?.linkedin?.message && (
                      <p className="text-red-400 text-sm text-left">
                        {errors.linkedin.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Website */}
                <div className="flex flex-col gap-2 w-full">
                  <label
                    htmlFor="web"
                    className="text-left text-base leading-6"
                  >
                    Website
                  </label>
                  <input
                    {...register('web')}
                    type="text"
                    id="web"
                    placeholder="Enter your website"
                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                  />
                  {errors?.web?.message && (
                    <p className="text-red-400 text-sm text-left">
                      {errors.web.message}
                    </p>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 w-full">
                  <button
                    type="button"
                    className="btn border border-[#B5BCC1] border-opacity-35 w-full sm:w-max px-8 py-2 lg:py-3 gap-2 lg:gap-3 rounded flex items-center justify-center text-white text-base"
                    onClick={() => setOpen(false)}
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

export default UpdateCrewProfile;
