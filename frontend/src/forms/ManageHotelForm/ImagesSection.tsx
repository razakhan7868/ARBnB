import { useFormContext } from "react-hook-form";
import { HotelFormData } from "./ManageHotelForm";
import { ImagePlus, Trash2 } from "lucide-react";

const ImagesSection = () => {
  const {
    register,
    formState: { errors },
    watch,
    setValue,
  } = useFormContext<HotelFormData>();

  const existingImageUrls = watch("imageUrls");

  const handleDelete = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    imageUrl: string
  ) => {
    event.preventDefault();
    setValue(
      "imageUrls",
      existingImageUrls.filter((url) => url !== imageUrl)
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Images</h2>
      <p className="text-gray-500 text-sm mb-2">Add high-quality photos to make your property stand out.</p>
      
      <div className="flex flex-col gap-6">
        {existingImageUrls && existingImageUrls.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {existingImageUrls.map((url, index) => (
              <div key={url} className="relative group aspect-square rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <img src={url} alt={`Property ${index}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center">
                  <button
                    onClick={(event) => handleDelete(event, url)}
                    className="bg-white/10 hover:bg-red-500/90 text-white p-3 rounded-full backdrop-blur-sm transition-all shadow-lg active:scale-95 flex flex-col items-center gap-1"
                  >
                    <Trash2 size={24} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="relative">
           <div className="border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 hover:border-blue-400 transition-all rounded-3xl p-10 flex flex-col items-center justify-center text-center group cursor-pointer">
             <div className="bg-white p-4 rounded-full shadow-sm mb-4 text-blue-500 group-hover:scale-110 transition-transform group-hover:text-blue-600">
               <ImagePlus size={32} />
             </div>
             <h3 className="text-lg font-bold text-gray-900 mb-1">Upload Property Photos</h3>
             <p className="text-gray-500 text-sm max-w-sm">Drag and drop images here, or click to browse. Supported formats: JPG, PNG. (Max 6 images)</p>
             
             <input
               type="file"
               multiple
               accept="image/*"
               className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
               {...register("imageFiles", {
                 validate: (imageFiles) => {
                   const totalLength =
                     (imageFiles?.length || 0) + (existingImageUrls?.length || 0);

                   if (totalLength === 0) {
                     return "At least one image is required";
                   }

                   if (totalLength > 6) {
                     return "Maximum 6 images allowed";
                   }

                   return true;
                 },
               })}
             />
           </div>
        </div>
      </div>
      {errors.imageFiles && (
        <span className="text-red-500 text-sm font-medium mt-1 pl-1">
          {errors.imageFiles.message}
        </span>
      )}
    </div>
  );
};

export default ImagesSection;