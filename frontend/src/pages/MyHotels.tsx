import { useQuery } from "react-query";
import { Link } from "react-router-dom";
import * as apiClient from "../api-client";
import { MapPin, Building, Banknote, Users, Star, Plus, Edit } from "lucide-react";

const MyHotels = () => {
  const { data: hotelData } = useQuery(
    "fetchMyHotels",
    apiClient.fetchMyHotels,
    {
      onError: () => {},
    }
  );

  if (!hotelData) {
    return (
      <div className="flex flex-col items-center justify-center p-10 min-h-[40vh] bg-white rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">No Hotels Found</h2>
        <p className="text-gray-500 mb-6">You haven't added any properties to your portfolio yet.</p>
        <Link
          to="/add-hotel"
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20 active:scale-95"
        >
          <Plus size={20} /> Add Your First Hotel
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">My Portfolio</h1>
          <p className="text-gray-500 mt-1 font-medium">Manage your listed properties and their details</p>
        </div>
        <Link
          to="/add-hotel"
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20 active:scale-95 whitespace-nowrap"
        >
          <Plus size={20} /> Add New Hotel
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {hotelData.map((hotel) => (
          <div
            key={hotel._id}
            data-testid="hotel-card"
            className="group flex flex-col bg-white border border-gray-100 rounded-2xl p-6 md:p-8 gap-6 shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <div className="flex justify-between items-start border-b border-gray-100 pb-4">
              <h2 className="text-2xl font-extrabold text-gray-900 group-hover:text-blue-600 transition-colors">{hotel.name}</h2>
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider hidden sm:block">
                Listed
              </span>
            </div>
            
            <div className="whitespace-pre-line text-gray-600 text-sm leading-relaxed line-clamp-3">
              {hotel.description}
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mt-2">
              <div className="border border-gray-100 bg-gray-50 text-gray-700 rounded-xl p-3 flex flex-col items-center justify-center gap-1.5 hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all text-center">
                <MapPin size={22} className="text-blue-500" />
                <span className="text-xs font-bold truncate w-full">{hotel.city}, {hotel.country}</span>
              </div>
              <div className="border border-gray-100 bg-gray-50 text-gray-700 rounded-xl p-3 flex flex-col items-center justify-center gap-1.5 hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all text-center">
                <Building size={22} className="text-indigo-500" />
                <span className="text-xs font-bold truncate w-full">{hotel.type}</span>
              </div>
              <div className="border border-gray-100 bg-gray-50 text-gray-700 rounded-xl p-3 flex flex-col items-center justify-center gap-1.5 hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all text-center">
                <Banknote size={22} className="text-emerald-500" />
                <span className="text-xs font-bold truncate w-full">£{hotel.pricePerNight} / night</span>
              </div>
              <div className="border border-gray-100 bg-gray-50 text-gray-700 rounded-xl p-3 flex flex-col items-center justify-center gap-1.5 hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all text-center">
                <Users size={22} className="text-orange-500" />
                <span className="text-xs font-bold truncate w-full">{hotel.adultCount} <span className="text-[10px] text-gray-500">adults</span>, {hotel.childCount} <span className="text-[10px] text-gray-500">children</span></span>
              </div>
              <div className="border border-gray-100 bg-gray-50 text-gray-700 rounded-xl p-3 flex flex-col items-center justify-center gap-1.5 hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all text-center">
                <Star size={22} className="text-yellow-400 fill-yellow-400" />
                <span className="text-xs font-bold truncate w-full">{hotel.starRating} Stars</span>
              </div>
            </div>
            
            <div className="flex justify-end mt-2 pt-4 border-t border-gray-100">
              <Link
                to={`/edit-hotel/${hotel._id}`}
                className="flex items-center gap-1.5 bg-gray-900 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-gray-800 transition-all active:scale-95"
              >
                <Edit size={16} /> Edit Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyHotels;