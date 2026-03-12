import { useFormContext } from "react-hook-form";
import { HotelFormData } from "./ManageHotelForm";

const GuestsSection = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<HotelFormData>();

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Guests</h2>
      <p className="text-gray-500 text-sm mb-2">Specify the maximum number of guests this property can accommodate.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-100">
        <label className="flex flex-col gap-1.5 flex-1">
          <span className="text-gray-700 text-sm font-bold">Adults</span>
          <input
            className="appearance-none bg-white border border-gray-200 text-gray-900 font-medium py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all w-full placeholder:text-gray-400"
            type="number"
            min={1}
            placeholder="2"
            {...register("adultCount", {
              required: "This field is required",
            })}
          />
          {errors.adultCount?.message && (
            <span className="text-red-500 text-sm font-medium mt-1 pl-1">
              {errors.adultCount?.message}
            </span>
          )}
        </label>
        
        <label className="flex flex-col gap-1.5 flex-1">
          <span className="text-gray-700 text-sm font-bold">Children</span>
          <input
            className="appearance-none bg-white border border-gray-200 text-gray-900 font-medium py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all w-full placeholder:text-gray-400"
            type="number"
            min={0}
            placeholder="0"
            {...register("childCount", {
              required: "This field is required",
            })}
          />
          {errors.childCount?.message && (
            <span className="text-red-500 text-sm font-medium mt-1 pl-1">
              {errors.childCount?.message}
            </span>
          )}
        </label>
      </div>
    </div>
  );
};

export default GuestsSection;