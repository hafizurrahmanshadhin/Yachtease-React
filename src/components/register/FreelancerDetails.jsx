import { useGetFreelancerCategory } from "@/hook/lists.hook";
import Input from "../shared/form/Input";
import Select from "../shared/form/Select";

// const freelanceCategoryOptions = [
//   { value: "Media & Content", label: "Media & Content" },
//   {
//     value: "Entertainment & Performance",
//     label: "Entertainment & Performance",
//   },
//   { value: "Culinary & Hospitality", label: "Culinary & Hospitality" },
//   { value: "Wellness & Care", label: "Wellness & Care" },
//   { value: "Activities & Instruction", label: "Activities & Instruction" },
//   { value: "Safety & Security", label: "Safety & Security" },
//   { value: "Events & Planning", label: "Events & Planning" },
//   { value: "Technical & Maintenance", label: "Technical & Maintenance" },
//   { value: "Admin & Logistics", label: "Admin & Logistics" },
//   { value: "Other", label: "Other" },
// ];

export default function FreelancerDetails({ handleNextStep }) {
  const {
    data: freelanceCategoryOptions,
    isLoading: isfreelanceCategoryOptionsLoading,
  } = useGetFreelancerCategory();

  return (
    <>
      <h2 className="text-center section-title">
        Provide Your Basic Information.
      </h2>

      <div className="space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-7 xl:space-y-[30px] max-w-[590px] w-full mx-auto mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-[60px]">
        <Input
          name="freelancer_name"
          label="Freelance Name"
          placeholder="Yacht Name  | e.g - Yachtease Photography"
        />

        <Select
          name="freelancer_category"
          label="Freelance Category"
          placeholder="Select Category"
          options={freelanceCategoryOptions}
          disabled={isfreelanceCategoryOptionsLoading}
        />

        <button
          type="button"
          className={`w-full btn btn-primary rounded-lg px-4 sm:px-5 md:px-6 lg:px-[30px] py-3.5 md:py-4 lg:py-[20px] text-lg lg:text-xl xl:text-2xl leading-6 font-Inter font-semibold hover:scale-[0.99] transition-transform duration-100`}
          onClick={handleNextStep}
        >
          Next
        </button>
      </div>
    </>
  );
}
