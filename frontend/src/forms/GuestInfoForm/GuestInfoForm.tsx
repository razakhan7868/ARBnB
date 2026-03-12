import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { useSearchContext } from "../../contexts/SearchContext";
import { useAppContext } from "../../contexts/AppContext";
import { useLocation, useNavigate } from "react-router-dom";
import { Calendar, Users } from "lucide-react";

type Props = {
  hotelId: string;
  pricePerNight: number;
};

type GuestInfoFormData = {
  checkIn: Date;
  checkOut: Date;
  adultCount: number;
  childCount: number;
};

const GuestInfoForm = ({ hotelId, pricePerNight }: Props) => {
  const search = useSearchContext();
  const { isLoggedIn } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    watch,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<GuestInfoFormData>({
    defaultValues: {
      checkIn: search.checkIn,
      checkOut: search.checkOut,
      adultCount: search.adultCount,
      childCount: search.childCount,
    },
  });

  const checkIn = watch("checkIn");
  const checkOut = watch("checkOut");

  const minDate = new Date();
  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() + 1);

  const onSignInClick = (data: GuestInfoFormData) => {
    search.saveSearchValues(
      "",
      data.checkIn,
      data.checkOut,
      data.adultCount,
      data.childCount
    );
    navigate("/sign-in", { state: { from: location } });
  };

  const onSubmit = (data: GuestInfoFormData) => {
    search.saveSearchValues(
      "",
      data.checkIn,
      data.checkOut,
      data.adultCount,
      data.childCount
    );
    navigate(`/hotel/${hotelId}/booking`);
  };

  return (
    <div className="flex flex-col bg-white">
      <div className="bg-blue-600 px-6 py-4">
        <h3 className="text-white text-xl font-bold flex items-center gap-1">
          <span className="text-3xl font-extrabold tracking-tight">£{pricePerNight}</span>
          <span className="text-sm font-medium text-blue-100 mt-1">/night</span>
        </h3>
      </div>
      
      <div className="p-6">
        <form
          onSubmit={
            isLoggedIn ? handleSubmit(onSubmit) : handleSubmit(onSignInClick)
          }
          className="space-y-4"
        >
          <div className="grid grid-cols-1 gap-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar size={18} className="text-gray-400" />
              </div>
              <DatePicker
                required
                selected={checkIn}
                onChange={(date) => setValue("checkIn", date as Date)}
                selectsStart
                startDate={checkIn}
                endDate={checkOut}
                minDate={minDate}
                maxDate={maxDate}
                placeholderText="Check-in Date"
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 font-medium py-3 pl-10 pr-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all placeholder:text-gray-400"
                wrapperClassName="w-full"
              />
            </div>
            
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar size={18} className="text-gray-400" />
              </div>
              <DatePicker
                required
                selected={checkOut}
                onChange={(date) => setValue("checkOut", date as Date)}
                selectsStart
                startDate={checkIn}
                endDate={checkOut}
                minDate={minDate}
                maxDate={maxDate}
                placeholderText="Check-out Date"
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 font-medium py-3 pl-10 pr-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all placeholder:text-gray-400"
                wrapperClassName="w-full"
              />
            </div>
            
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 flex gap-4">
              <label className="flex flex-col flex-1 relative">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 ml-1 flex items-center gap-1">
                  <Users size={12} /> Adults
                </span>
                <input
                  className="w-full bg-transparent p-1 focus:outline-none font-bold text-gray-900 text-lg"
                  type="number"
                  min={1}
                  max={20}
                  {...register("adultCount", {
                    required: "Required",
                    min: {
                      value: 1,
                      message: "Min 1 adult",
                    },
                    valueAsNumber: true,
                  })}
                />
              </label>
              <div className="w-px bg-gray-200"></div>
              <label className="flex flex-col flex-1 relative">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 ml-1">Children</span>
                <input
                  className="w-full bg-transparent p-1 focus:outline-none font-bold text-gray-900 text-lg"
                  type="number"
                  min={0}
                  max={20}
                  {...register("childCount", {
                    valueAsNumber: true,
                  })}
                />
              </label>
            </div>
            {errors.adultCount && (
              <span className="text-red-500 font-medium text-sm pl-1">
                {errors.adultCount.message}
              </span>
            )}
            
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 px-4 rounded-xl font-bold transition-all shadow-md shadow-blue-500/20 active:scale-[0.98] mt-2 text-lg">
              {isLoggedIn ? "Book Now" : "Sign in to Book"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GuestInfoForm;