import { useQuery } from "react-query";
import * as apiClient from "../api-client";
import LatestDestinationCard from "../components/LastestDestinationCard";

const Home = () => {
  const { data: hotels } = useQuery("fetchQuery", () =>
    apiClient.fetchHotels()
  );

  const topRowHotels = hotels?.slice(0, 2) || [];
  const bottomRowHotels = hotels?.slice(2) || [];

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="text-center md:text-left space-y-2">
        <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          Latest Destinations
        </h2>
        <p className="text-lg text-gray-600 font-medium">
          Most recent destinations added by our leading hosts
        </p>
      </div>
      
      <div className="flex flex-col gap-6">
        {/* Top Featured Row - Larger Cards */}
        <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
          {topRowHotels.map((hotel, index) => (
            <div key={hotel._id || index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
              <LatestDestinationCard hotel={hotel} featured={true} />
            </div>
          ))}
        </div>
        
        {/* Bottom Row - Standard Cards */}
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
          {bottomRowHotels.map((hotel, index) => (
            <div key={hotel._id || index} className="animate-slide-up" style={{ animationDelay: `${(index + 2) * 100}ms` }}>
              <LatestDestinationCard hotel={hotel} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;