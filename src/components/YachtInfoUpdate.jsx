import { useState } from "react";
import { Controller } from "react-hook-form";
import CalenderSvg from "../assets/CalenderSvg";
import deleteButton from "../assets/delete.svg";
import downArrow from "../assets/downArrow.svg";
import editButton from "../assets/edit.svg";
import imageIcon from "../assets/image-icon.svg";
import { useUpdateYachtInformation } from "../hook/yacht-profile.hook";
import CustomDatePicker from "./CustomDatePicker";
import PostSuccessfulModal from "./PostSuccessfulModal";

const yachtTypeOptions = [
  { value: "Under 15M (Under <49ft)", label: "Under 15M (Under <49ft)" },
  { value: "15M > 24M (49ft - 79ft)", label: "15M > 24M (49ft - 79ft)" },
  { value: "24M > 50M (79ft - 164ft)", label: "24M > 50M (79ft - 164ft)" },
  { value: "50M > 100M (164ft - 328ft)", label: "50M > 100M (164ft - 328ft)" },
  { value: "100M+ (328ft+)", label: "100M+ (328ft+)" },
];

function YachtInfoUpdate() {
  const { form, open, setOpen, mutate, isPending, preview, setPreview } =
    useUpdateYachtInformation();
  const { register, handleSubmit, control } = form;

  const [isOpen, setIsOpen] = useState(false);

  const onSubmit = (data) => {
    console.log({ image: data?.yacht_images });
    mutate({
      ...data,
      yacht_images:
        typeof data?.yacht_images === "string" ? null : [data?.yacht_images],
      yacht_year_build: data?.yacht_year_build
        ? new Date(data?.yacht_year_build).getFullYear().toString()
        : null,
    });
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 cursor-pointer"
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
                  Edit Yacht Informattion
                </h1>
                <img
                  src={deleteButton}
                  alt="Close"
                  className="cursor-pointer w-4 sm:w-5 lg:w-6 h-4 sm:h-5 lg:h-6"
                  onClick={onClose}
                />
              </div>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-6 text-center mb-4 w-full"
              >
                <label className="cursor-pointer border rounded border-light w-[80%] h-40 flex items-center justify-center mx-auto relative">
                  <Controller
                    name="yacht_images"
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
                  {preview && (
                    <img
                      src={preview}
                      alt="icon"
                      className="opacity-40 w-full h-full absolute"
                    />
                  )}
                  <img
                    src={imageIcon}
                    alt="icon"
                    className="flex items-center justify-center"
                  />
                </label>

                {/* Name Input */}
                <div className="flex flex-col gap-2 w-full">
                  <label
                    htmlFor="yacht_name"
                    className="text-left text-sm sm:text-base leading-6"
                  >
                    Yacht Name
                  </label>
                  <input
                    {...register("yacht_name")}
                    type="text"
                    id="yacht_name"
                    placeholder="Enter yacht name"
                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                  />
                </div>

                {/* Plan Type Dropdown */}
                <div className="flex flex-col gap-2 w-full">
                  <label
                    htmlFor="yacht_type"
                    className="text-left text-sm sm:text-base leading-6"
                  >
                    Yacht Type
                  </label>
                  <div
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full relative cursor-pointer"
                  >
                    <select
                      {...register("yacht_type")}
                      id="yacht_type"
                      className="px-3 py-4 bg-[#091820] text-light text-xs sm:text-sm leading-[21px] w-full appearance-none border border-white border-opacity-40 outline-none rounded-[4px]"
                    >
                      <option value="">Plan Type</option>
                      {yachtTypeOptions?.map((item) => (
                        <option value={item.value} key={item.value}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                    <img
                      src={downArrow}
                      alt="Dropdown Arrow"
                      className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none transition-all duration-300 ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                    />
                  </div>
                </div>

                {/* Location */}
                <div className="flex flex-col gap-2 w-full">
                  <label
                    htmlFor="yacht_length"
                    className="text-left text-sm sm:text-base leading-6"
                  >
                    Length
                  </label>
                  <input
                    {...register("yacht_length")}
                    type="number"
                    id="yacht_length"
                    placeholder="Enter Length (e.g., 80 feet)"
                    min="0"
                    onKeyDown={(e) => {
                      if (e.key === "-" || e.key === "e" || e.key === "+") {
                        e.preventDefault();
                      }
                    }}
                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                  />
                </div>

                {/* Year Built */}
                <div className="flex flex-col gap-2 w-full">
                  <label
                    htmlFor="yacht_year_build"
                    className="text-left text-sm sm:text-base leading-6"
                  >
                    Year Built
                  </label>
                  {/* <input {...register("number")} type="text" id="number" placeholder="Enter Year Built (e.g., 2015)"
                                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]" /> */}

                  <label className="relative flex items-center justify-between rounded-md border-[0.5px] border-white/40  px-4 bg-[#091820] w-full">
                    <Controller
                      className=""
                      name="yacht_year_build"
                      control={control}
                      render={({ field }) => (
                        <CustomDatePicker
                          value={field.value}
                          onChange={field.onChange}
                          showYearPicker
                          placeholderText="YYYY"
                          dateFormat="yyyy"
                        />
                      )}
                    />
                    <CalenderSvg />
                  </label>
                </div>

                {/* Location */}
                <div className="flex flex-col gap-2 w-full">
                  <label
                    htmlFor="yacht_location"
                    className="text-left text-sm sm:text-base leading-6"
                  >
                    Location
                  </label>
                  <input
                    {...register("yacht_location")}
                    id="yacht_location"
                    placeholder="Enter current location"
                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                  />
                </div>
                {/* Buttons */}
                <div className="flex justify-end gap-3 w-full">
                  <button
                    onClick={() => setOpen(false)}
                    type="button"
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
                      {isPending ? "Updating..." : "Update"}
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

export default YachtInfoUpdate;
