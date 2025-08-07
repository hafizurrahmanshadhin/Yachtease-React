import Input from "@/components/shared/form/Input";
import Select from "@/components/shared/form/Select";
import { useGetYachtSizeList } from "@/hook/lists.hook";

export default function YachtDetails({ handleNextStep }) {
  const { data: yachtSizeOptions, isLoading: isYachtSizeLoading } =
    useGetYachtSizeList();

  return (
    <>
      <h2 className="text-center section-title">
        Provide your basic information.
      </h2>

      <div className="space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-7 xl:space-y-[30px] max-w-[590px] w-full mx-auto mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-[60px]">
        <Input
          name="yacht_name"
          label="Yacht Name"
          placeholder="Yacht Name  | e.g - M/Y Yachtease"
        />

        <Select
          name="yacht_type"
          label="Yacht Size"
          placeholder="Select The Yacht Size"
          options={yachtSizeOptions}
          disabled={isYachtSizeLoading}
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
