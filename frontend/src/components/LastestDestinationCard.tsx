import { Link } from "react-router-dom";
import { HotelType } from "../../../backend/src/shared/types";
import { MapPin } from "lucide-react";

type Props = {
  hotel: HotelType;
  featured?: boolean;
};

const LatestDestinationCard = ({ hotel, featured = false }: Props) => {
  return (
    <Link
      to={`/detail/${hotel._id}`}
      className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 block bg-white"
    >
      <div className={`${featured ? 'h-[400px]' : 'h-[300px]'} w-full overflow-hidden`}>
        <img
          src={hotel.imageUrls[0]}
          alt={hotel.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      <div className="absolute bottom-0 left-0 p-5 sm:p-6 w-full transform group-hover:-translate-y-1 transition-transform duration-300">
        <h3 className="text-white font-extrabold tracking-tight text-2xl sm:text-3xl drop-shadow-md mb-1">
          {hotel.name}
        </h3>
        
        <div className="flex items-center text-gray-200 mt-2 gap-1.5 opacity-90">
           <MapPin size={16} className="text-blue-400 shrink-0" />
           <p className="text-sm font-medium truncate">
             {hotel.city}, {hotel.country}
           </p>
        </div>
        
        <div className="mt-3 flex items-center justify-between">
           <span className="text-white/90 text-sm font-semibold bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
              Details
           </span>
           <span className="text-white font-bold text-lg drop-shadow-md">
             £{hotel.pricePerNight} <span className="text-sm font-normal text-gray-300">/night</span>
           </span>
        </div>
      </div>
    </Link>
  );
};

export default LatestDestinationCard;
