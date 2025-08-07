import editButton from "@/assets/edit.svg";
import { useUpdateSupplierInformation } from "@/hook/supplier-profile.hook";
import deleteButton from "../../assets/delete.svg";
import PostSuccessfulModal from "../PostSuccessfulModal";

function SupplierDetailsUpdate() {
  const {
    form,
    mutate: updateProfile,
    isPending,
    open,
    setOpen,
  } = useUpdateSupplierInformation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  const onSubmit = (data) => {
    console.log({ data });
    updateProfile(data);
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
        <div className="fixed inset-0 flex items-center justify-center bg-[#071218] bg-opacity-50 z-[200] transform transition-all ease-out duration-300">
          <PostSuccessfulModal>
            <div>
              <div className="flex items-center justify-between py-4 mb-6">
                <h1 className="text-xl sm:text-2xl font-semibold leading-9">
                  Edit Business Information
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
                {/* Business Name */}
                <div className="flex flex-col gap-2 w-full">
                  <label
                    htmlFor="business_name"
                    className="text-left text-base leading-6"
                  >
                    Business Name
                  </label>
                  <input
                    {...register("business_name")}
                    type="text"
                    id="business_name"
                    placeholder="Business Name"
                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                  />
                  {errors?.business_name?.message && (
                    <p className="text-red-400 text-left">
                      {errors?.business_name?.message}
                    </p>
                  )}
                </div>
                {/* Description */}
                <div className="flex flex-col gap-2 w-full">
                  <label
                    htmlFor="bio"
                    className="text-left text-base leading-6"
                  >
                    Description
                  </label>
                  <textarea
                    {...register("bio")}
                    type="text"
                    id="bio"
                    rows={5}
                    placeholder="Description..."
                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                  />
                  {errors?.bio?.message && (
                    <p className="text-red-400 text-left">
                      {errors?.bio?.message}
                    </p>
                  )}
                </div>
                {/* Price */}
                <div className="flex flex-col gap-2 w-full">
                  <label
                    htmlFor="price_per_hour"
                    className="text-left text-base leading-6"
                  >
                    Price per Hour
                  </label>
                  <input
                    {...register("price_per_hour")}
                    type="number"
                    id="price_per_hour"
                    placeholder="Price per hour"
                    min="0"
                    onKeyDown={(e) => {
                      if (e.key === "-" || e.key === "e" || e.key === "+") {
                        e.preventDefault();
                      }
                    }}
                    className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px]"
                  />
                  {errors?.price_per_hour?.message && (
                    <p className="text-red-400 text-left">
                      {errors?.price_per_hour?.message}
                    </p>
                  )}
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

export default SupplierDetailsUpdate;
