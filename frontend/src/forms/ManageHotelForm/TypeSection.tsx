import { useFormContext } from "react-hook-form";
import { hotelTypes } from "../../config/hotel-options-config";
import { HotelFormData } from "./ManageHotelForm";

const TypeSection = () => {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext<HotelFormData>();

  const typeWatch = watch("type");

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Property Type</h2>
      <p className="text-gray-500 text-sm mb-2">Select the category that best describes your property.</p>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {hotelTypes.map((type) => (
          <label
            key={type}
            className={`
              cursor-pointer rounded-xl px-4 py-3 text-sm font-bold text-center transition-all duration-200 border
              ${
                typeWatch === type
                  ? "bg-blue-50 border-blue-500 text-blue-700 shadow-sm ring-1 ring-blue-500"
                  : "bg-white border-gray-200 text-gray-600 hover:border-blue-300 hover:bg-gray-50"
              }
            `}
          >
            <input
              type="radio"
              value={type}
              {...register("type", {
                required: "This field is required",
              })}
              className="hidden"
            />
            <span>{type}</span>
          </label>
        ))}
      </div>
      {errors.type && (
        <span className="text-red-500 text-sm font-medium mt-1 pl-1">
          {errors.type.message}
        </span>
      )}
    </div>
  );
};

export default TypeSection;