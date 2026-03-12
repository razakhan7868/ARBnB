import { useFormContext } from "react-hook-form";
import { HotelFormData } from "./ManageHotelForm";

const DetailsSection = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<HotelFormData>();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <label className="text-gray-700 text-sm font-bold">Property Name</label>
        <input
          type="text"
          className="appearance-none bg-gray-50 border border-gray-200 text-gray-900 font-medium py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all w-full placeholder:text-gray-400"
          placeholder="e.g. The Grand Budapest Hotel"
          {...register("name", { required: "This field is required" })}
        />
        {errors.name && (
          <span className="text-red-500 text-sm font-medium mt-1 pl-1">{errors.name.message}</span>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex flex-col gap-1.5 flex-1">
          <label className="text-gray-700 text-sm font-bold">City</label>
          <input
            type="text"
            className="appearance-none bg-gray-50 border border-gray-200 text-gray-900 font-medium py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all w-full placeholder:text-gray-400"
            placeholder="e.g. London"
            {...register("city", { required: "This field is required" })}
          />
          {errors.city && (
            <span className="text-red-500 text-sm font-medium mt-1 pl-1">{errors.city.message}</span>
          )}
        </div>
        
        <div className="flex flex-col gap-1.5 flex-1">
          <label className="text-gray-700 text-sm font-bold">Country</label>
          <input
            type="text"
            className="appearance-none bg-gray-50 border border-gray-200 text-gray-900 font-medium py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all w-full placeholder:text-gray-400"
            placeholder="e.g. United Kingdom"
            {...register("country", { required: "This field is required" })}
          />
          {errors.country && (
            <span className="text-red-500 text-sm font-medium mt-1 pl-1">{errors.country.message}</span>
          )}
        </div>
      </div>
      
      <div className="flex flex-col gap-1.5">
        <label className="text-gray-700 text-sm font-bold">Description</label>
        <textarea
          rows={6}
          className="appearance-none bg-gray-50 border border-gray-200 text-gray-900 font-medium py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all w-full placeholder:text-gray-400 resize-y"
          placeholder="Describe what makes your property special..."
          {...register("description", { required: "This field is required" })}
        ></textarea>
        {errors.description && (
          <span className="text-red-500 text-sm font-medium mt-1 pl-1">{errors.description.message}</span>
        )}
      </div>
      
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex flex-col gap-1.5 flex-1">
          <label className="text-gray-700 text-sm font-bold">Price Per Night (£)</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-500 font-bold">£</span>
            <input
              type="number"
              min={1}
              className="appearance-none bg-gray-50 border border-gray-200 text-gray-900 font-medium py-3 pl-8 pr-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all w-full placeholder:text-gray-400"
              placeholder="100"
              {...register("pricePerNight", { required: "This field is required" })}
            />
          </div>
          {errors.pricePerNight && (
            <span className="text-red-500 text-sm font-medium mt-1 pl-1">{errors.pricePerNight.message}</span>
          )}
        </div>
        
        <div className="flex flex-col gap-1.5 flex-1 relative">
          <label className="text-gray-700 text-sm font-bold">Star Rating</label>
          <select
            {...register("starRating", {
              required: "This field is required",
            })}
            className="appearance-none bg-gray-50 border border-gray-200 text-gray-900 font-medium py-3 pl-4 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all w-full cursor-pointer hover:border-blue-200"
          >
            <option value="" disabled className="text-gray-400">
              Select a Star Rating
            </option>
            {[1, 2, 3, 4, 5].map((num) => (
              <option key={num} value={num}>{num} Star{num > 1 ? 's' : ''}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute bottom-3 right-4 flex items-center text-gray-500">
             <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
          </div>
          {errors.starRating && (
            <span className="text-red-500 text-sm font-medium mt-1 pl-1">{errors.starRating.message}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailsSection;