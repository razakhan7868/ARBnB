import { FormEvent, useState } from "react";
import { useSearchContext } from "../contexts/SearchContext";
import { MapPin, Users, CalendarDays, Search } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {
  const navigate = useNavigate();
  const search = useSearchContext();

  const [destination, setDestination] = useState<string>(search.destination);
  const [checkIn, setCheckIn] = useState<Date>(search.checkIn);
  const [checkOut, setCheckOut] = useState<Date>(search.checkOut);
  const [adultCount, setAdultCount] = useState<number>(search.adultCount);
  const [childCount, setChildCount] = useState<number>(search.childCount);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    search.saveSearchValues(
      destination,
      checkIn,
      checkOut,
      adultCount,
      childCount,
    );
    navigate("/search");
  };

  const minDate = new Date();
  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() + 1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 -mt-12 lg:-mt-14 mb-14">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-xl border border-gray-100 p-3 lg:p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-4 items-center focus-within:ring-2 focus-within:ring-blue-100 transition-all duration-300"
      >
        <div className="flex bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 items-center gap-3 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400 transition-colors w-full">
          <MapPin size={22} className="text-blue-500 shrink-0" />
          <input
            placeholder="Where are you going?"
            className="bg-transparent text-gray-800 text-base w-full focus:outline-none placeholder:text-gray-400 font-medium"
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
          />
        </div>

        <div className="flex bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 items-center gap-4 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400 transition-colors w-full">
          <Users size={22} className="text-blue-500 shrink-0" />
          <div className="flex flex-1 justify-between gap-4">
            <label className="flex items-center gap-1.5 text-sm font-medium text-gray-600 whitespace-nowrap">
              Adults
              <input
                className="w-12 bg-transparent text-gray-800 text-base focus:outline-none font-bold text-center"
                type="number"
                min={1}
                max={20}
                value={adultCount}
                onChange={(event) =>
                  setAdultCount(parseInt(event.target.value))
                }
              />
            </label>
            <label className="flex items-center gap-1.5 text-sm font-medium text-gray-600 whitespace-nowrap border-l border-gray-300 pl-4">
              Children
              <input
                className="w-12 bg-transparent text-gray-800 text-base focus:outline-none font-bold text-center"
                type="number"
                min={0}
                max={20}
                value={childCount}
                onChange={(event) =>
                  setChildCount(parseInt(event.target.value))
                }
              />
            </label>
          </div>
        </div>

        <div className="flex bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 items-center gap-3 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400 transition-colors w-full">
          <CalendarDays size={22} className="text-blue-500 shrink-0" />
          <DatePicker
            selected={checkIn}
            onChange={(date) => setCheckIn(date as Date)}
            selectsStart
            startDate={checkIn}
            endDate={checkOut}
            minDate={minDate}
            maxDate={maxDate}
            placeholderText="Check-in Date"
            className="bg-transparent text-gray-800 text-base w-full focus:outline-none font-medium placeholder:text-gray-400"
            wrapperClassName="w-full"
          />
        </div>

        <div className="flex bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 items-center gap-3 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400 transition-colors w-full">
          <CalendarDays size={22} className="text-blue-500 shrink-0" />
          <DatePicker
            selected={checkOut}
            onChange={(date) => setCheckOut(date as Date)}
            selectsEnd
            startDate={checkIn}
            endDate={checkOut}
            minDate={minDate}
            maxDate={maxDate}
            placeholderText="Check-out Date"
            className="bg-transparent text-gray-800 text-base w-full focus:outline-none font-medium placeholder:text-gray-400"
            wrapperClassName="w-full"
          />
        </div>

        <div className="flex gap-2 w-full h-full lg:h-auto">
          <button className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-xl font-bold transition-all shadow-md shadow-blue-500/20 active:scale-[0.98]">
            <Search size={20} />
            Search
          </button>
          <button
            type="button"
            onClick={() => {
              setDestination("");
              setCheckIn(new Date());
              setCheckOut(new Date());
              setAdultCount(1);
              setChildCount(0);
            }}
            className="flex-none flex items-center justify-center bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 py-4 px-5 rounded-xl font-bold transition-all active:scale-[0.98]"
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
