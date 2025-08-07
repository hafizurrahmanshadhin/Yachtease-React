import {
  useGetCrewDepartmentList,
  useGetNationalityList,
} from "@/hook/lists.hook";
import Select from "../shared/form/Select";

// const departmentOptions = [
//   { value: "Deck", label: "Deck" },
//   { value: "Engineering", label: "Engineering" },
//   { value: "Interior", label: "Interior" },
//   { value: "Galley", label: "Galley" },
//   { value: "Security", label: "Security" },
//   { value: "Captain", label: "Captain" },
//   { value: "Spa", label: "Spa" },
//   { value: "Purser", label: "Purser" },
// ];

// const topNationalityOptions = [
//   { value: "Filipino", label: "Filipino" },
//   { value: "Indian", label: "Indian" },
//   { value: "Indonesian", label: "Indonesian" },
//   { value: "South African", label: "South African" },
//   { value: "British", label: "British" },
//   { value: "American", label: "American" },
//   { value: "Australian", label: "Australian" },
//   { value: "New Zealander", label: "New Zealander" },
//   { value: "French", label: "French" },
//   { value: "Italian", label: "Italian" },
//   { value: "Spanish", label: "Spanish" },
//   { value: "Croatian", label: "Croatian" },
//   { value: "Greek", label: "Greek" },
//   { value: "Turkish", label: "Turkish" },
//   { value: "Russian", label: "Russian" },
//   { value: "Ukrainian", label: "Ukrainian" },
//   { value: "Polish", label: "Polish" },
//   { value: "Romanian", label: "Romanian" },
//   { value: "Brazilian", label: "Brazilian" },
//   { value: "Mexican", label: "Mexican" },
// ];

export default function CrewDetails({ handleNextStep }) {
  const { data: crewNationality } = useGetNationalityList();

  const { data: crowDepartment } = useGetCrewDepartmentList();

  return (
    <>
      <h2 className="text-center section-title">
        Provide Your Basic Information.
      </h2>

      <div className="space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-7 xl:space-y-[30px] max-w-[590px] w-full mx-auto mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-[60px]">
        <Select
          name="nationality"
          label="Nationality"
          placeholder="Your Nationality"
          options={crewNationality}
        />

        <Select
          name="department"
          label="Department"
          placeholder="Position"
          options={crowDepartment}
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
