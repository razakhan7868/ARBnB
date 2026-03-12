import { useQuery } from "react-query";
import { useParams, Link } from "react-router-dom";
import * as apiClient from "./../api-client";
import { Star, MapPin, CheckCircle2, ArrowLeft } from "lucide-react";
import GuestInfoForm from "../forms/GuestInfoForm/GuestInfoForm";

const Detail = () => {
  const { hotelId } = useParams();

  const { data: hotel } = useQuery(
    "fetchHotelById",
    () => apiClient.fetchHotelById(hotelId || ""),
    {
      enabled: !!hotelId,
    }
  );

  if (!hotel) {
    return <></>;
  }

  return (
    <div className="space-y-8 animate-fade-in-up pb-10">
      <div className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors w-fit">
        <Link to="/search" className="flex items-center gap-1">
          <ArrowLeft size={16} />
          Back to search results
        </Link>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="flex">
            {Array.from({ length: hotel.starRating }).map((_, i) => (
              <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
            ))}
          </span>
          <span className="text-sm font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded uppercase tracking-wider">
            {hotel.type}
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">{hotel.name}</h1>
        <div className="flex items-center text-gray-600 gap-1.5 mt-2">
           <MapPin size={18} className="text-blue-600 shrink-0" />
           <p className="text-lg font-medium">
             {hotel.city}, {hotel.country}
           </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 rounded-2xl overflow-hidden">
        {hotel.imageUrls.map((image, index) => (
          <div key={index} className={`h-[250px] md:h-[350px] ${index === 0 ? 'md:col-span-2 lg:col-span-2 h-[350px] md:h-[500px]' : ''}`}>
            <img
              src={image}
              alt={`${hotel.name} - image ${index + 1}`}
              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10">
        <div className="space-y-8">
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">About this hotel</h2>
            <div className="whitespace-pre-line text-gray-600 leading-relaxed text-lg">
              {hotel.description}
            </div>
          </div>
          
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 tracking-tight">Popular facilities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {hotel.facilities.map((facility) => (
                <div key={facility} className="flex items-center gap-2 text-gray-700 font-medium">
                  <CheckCircle2 size={20} className="text-green-500 shrink-0" />
                  {facility}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="h-fit sticky top-24">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden">
            <GuestInfoForm
              pricePerNight={hotel.pricePerNight}
              hotelId={hotel._id}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;