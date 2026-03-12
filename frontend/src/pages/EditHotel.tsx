import { useMutation, useQuery } from "react-query";
import { useParams, Link } from "react-router-dom";
import * as apiClient from "../api-client";
import ManageHotelForm from "../forms/ManageHotelForm/ManageHotelForm";
import { useAppContext } from "../contexts/AppContext";
import { ArrowLeft } from "lucide-react";

const EditHotel = () => {
  const { hotelId } = useParams();
  const { showToast } = useAppContext();

  const { data: hotel } = useQuery(
    "fetchMyHotelById",
    () => apiClient.fetchMyHotelById(hotelId || ""),
    {
      enabled: !!hotelId,
    }
  );

  const { mutate, isLoading } = useMutation(apiClient.updateMyHotelById, {
    onSuccess: () => {
      showToast({ message: "Hotel Saved!", type: "SUCCESS" });
    },
    onError: () => {
      showToast({ message: "Error Saving Hotel", type: "ERROR" });
    },
  });

  const handleSave = (hotelFormData: FormData) => {
    mutate(hotelFormData);
  };

  return (
    <div className="animate-fade-in-up pb-10 space-y-6">
      <div className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors w-fit">
        <Link to="/my-hotels" className="flex items-center gap-1">
          <ArrowLeft size={16} />
          Back to My Portfolio
        </Link>
      </div>
      <ManageHotelForm hotel={hotel} onSave={handleSave} isLoading={isLoading} />
    </div>
  );
};

export default EditHotel;