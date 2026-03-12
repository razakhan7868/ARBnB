import { Star } from "lucide-react";

type Props = {
  selectedStars: string[];
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

const StarRatingFilter = ({ selectedStars, onChange }: Props) => {
  return (
    <div className="border-b border-gray-100 pb-6">
      <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Property Rating</h4>
      <div className="space-y-3">
        {["5", "4", "3", "2", "1"].map((star) => (
          <label key={star} className="flex items-center space-x-3 cursor-pointer group">
            <div className="relative flex items-center">
              <input
                type="checkbox"
                className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-gray-300 bg-white checked:border-blue-600 checked:bg-blue-600 transition-all hover:border-blue-400"
                value={star}
                checked={selectedStars.includes(star)}
                onChange={onChange}
              />
              <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 transition-opacity peer-checked:opacity-100">
                <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div className="flex items-center gap-1 group-hover:text-blue-600 transition-colors">
              <span className="text-gray-700 font-medium text-sm">{star} Stars</span>
              <div className="flex">
                {Array.from({ length: parseInt(star) }).map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-400 text-yellow-400 ml-0.5" />
                ))}
              </div>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default StarRatingFilter;
