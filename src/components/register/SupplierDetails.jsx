import { useGetSupplierCategory } from "@/hook/lists.hook";
import Input from "../shared/form/Input";
import Select from "../shared/form/Select";

// const businessCategoryOptions = [
//   { value: "Agents & Brokers", label: "Agents & Brokers" },
//   { value: "Service Providers", label: "Service Providers" },
//   { value: "Product Suppliers", label: "Product Suppliers" },
//   { value: "Crew & Staffing", label: "Crew & Staffing" },
//   { value: "Maintenance & Logistics", label: "Maintenance & Logistics" },
//   { value: "Other", label: "Other" },
// ];

export default function SupplierDetails({ handleNextStep }) {
  const { data: supplierCategory, isLoading: isSupplierCategoryLoading } =
    useGetSupplierCategory();

    console.log(supplierCategory)

  return (
    <>
      <h2 className="text-center section-title">
        Provide Your Basic Information.
      </h2>

      <div className="space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-7 xl:space-y-[30px] max-w-[590px] w-full mx-auto mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-[60px]">
        <Input
          name="business_name"
          label="Business Name"
          placeholder="Business Name | e.g - Yachtease"
        />
        <Select
          name="business_category"
          label="Business Category"
          placeholder="Select Categories"
          options={supplierCategory}
          disabled={isSupplierCategoryLoading}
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
