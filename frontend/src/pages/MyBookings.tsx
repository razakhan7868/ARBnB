import { useQuery } from "react-query";
import * as apiClient from "../api-client";
import { Link } from "react-router-dom";
import { CalendarDays, Users, MapPin, Search } from "lucide-react";

const MyBookings = () => {
  const { data: hotels } = useQuery(
    "fetchMyBookings",
    apiClient.fetchMyBookings
  );

  if (!hotels || hotels.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-10 min-h-[40vh] bg-white rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">No Bookings Found</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't booked any trips yet.</p>
        <Link
          to="/"
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20 active:scale-95"
        >
          <Search size={20} /> Discover Destinations
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in-up pb-10">
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">My Bookings</h1>
        <p className="text-gray-500 mt-1 font-medium">View and manage your upcoming and past reservations</p>
      </div>
      
      <div className="space-y-6">
        {hotels.map((hotel) => (
          <div key={hotel._id} className="grid grid-cols-1 lg:grid-cols-[300px_1fr] xl:grid-cols-[350px_1fr] bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="w-full h-[250px] lg:h-full relative overflow-hidden">
              <img
                src={hotel.imageUrls[0]}
                alt={hotel.name}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10"></div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h2 className="text-2xl font-extrabold text-white drop-shadow-md tracking-tight leading-tight line-clamp-2">
                  {hotel.name}
                </h2>
                <div className="flex items-center gap-1.5 mt-2 text-white/90 font-medium text-sm">
                   <MapPin size={16} className="text-blue-300" />
                   <span className="truncate">{hotel.city}, {hotel.country}</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col p-6 md:p-8 overflow-y-auto w-full">
              <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Reservation Details</h3>
              <div className="space-y-4">
                {hotel.bookings.map((booking, index) => (
                  <div key={booking._id || index} className="bg-gray-50 border border-gray-100 rounded-2xl p-5 hover:border-blue-200 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-100 p-2.5 rounded-xl text-blue-600 mt-0.5">
                          <CalendarDays size={20} />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Stay Dates</p>
                          <p className="font-semibold text-gray-900">
                            {new Date(booking.checkIn).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric'})} <span className="text-gray-400 mx-1">→</span>
                            {new Date(booking.checkOut).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric'})}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 pt-3 border-t border-gray-200/60">
                      <div className="bg-orange-100 p-2.5 rounded-xl text-orange-600 mt-0.5">
                        <Users size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Guests</p>
                        <p className="font-semibold text-gray-900">
                          {booking.adultCount} <span className="font-normal text-gray-600 mr-2">Adults</span>
                          {booking.childCount > 0 && (
                            <>
                              &bull; <span className="mx-2">{booking.childCount}</span> <span className="font-normal text-gray-600">Children</span>
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;