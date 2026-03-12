import { Link } from "react-router-dom";
import { HotelType } from "../../../backend/src/shared/types";
import { Star, MapPin, Building, CheckCircle2 } from "lucide-react";

type Props = {
  hotel: HotelType;
};

const SearchResultsCard = ({ hotel }: Props) => {
  return (
    <div className="group bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 gap-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col xl:flex-row">
      <div className="w-full xl:w-[320px] h-[240px] xl:h-full shrink-0 relative overflow-hidden rounded-xl">
        <img
          src={hotel.imageUrls[0]}
          alt={hotel.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
           <Building size={14} className="text-blue-600" />
           <span className="text-xs font-bold text-gray-700">{hotel.type}</span>
        </div>
      </div>
      
      <div className="flex flex-col flex-1 justify-between">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 drop-shadow-sm">
              {Array.from({ length: hotel.starRating }).map((_, i) => (
                <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>
          </div>
          <Link
            to={`/detail/${hotel._id}`}
            className="text-2xl font-extrabold text-gray-900 hover:text-blue-600 transition-colors duration-200 line-clamp-1"
          >
            {hotel.name}
          </Link>
          <div className="flex items-center text-gray-500 gap-1 mt-0.5">
             <MapPin size={16} className="shrink-0" />
             <span className="text-sm font-medium">{hotel.city}, {hotel.country}</span>
          </div>
        </div>

        <div className="my-4">
          <p className="line-clamp-3 text-gray-600 text-sm leading-relaxed">
            {hotel.description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mt-auto">
          <div className="flex flex-wrap gap-2 max-w-[60%]">
            {hotel.facilities.slice(0, 3).map((facility) => (
              <span key={facility} className="flex items-center gap-1 bg-green-50 text-green-700 border border-green-200 px-2.5 py-1 rounded-lg text-xs font-bold">
                <CheckCircle2 size={12} />
                {facility}
              </span>
            ))}
            {hotel.facilities.length > 3 && (
              <span className="text-xs font-bold text-gray-500 self-center ml-1">
                +{hotel.facilities.length - 3} more
              </span>
            )}
          </div>
          
          <div className="flex flex-col items-end gap-3 w-full sm:w-auto">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-500 mb-0.5">Starting from</p>
              <p className="text-3xl font-extrabold text-gray-900 h-8">
                £{hotel.pricePerNight} 
                <span className="text-base font-normal text-gray-500 ml-1">/night</span>
              </p>
            </div>
            <Link
              to={`/detail/${hotel._id}`}
              className="w-full sm:w-auto text-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-md shadow-blue-500/20 active:scale-95"
            >
              View details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResultsCard;
