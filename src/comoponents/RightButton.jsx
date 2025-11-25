import { ChevronsRight } from "lucide-react";

const RightButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="
        p-3 rounded-xl  
        bg-white/70 
        backdrop-blur-md 
        border border-gray-300 
        shadow-[0_4px_15px_rgba(0,0,0,0.1)]
        text-gray-700
        hover:bg-white 
        hover:border-gray-400
        hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)]
        hover:scale-105 
        active:scale-95
        transition-all duration-300
        flex items-center justify-center
        cursor-pointer
      "
    >
      <ChevronsRight strokeWidth={1.5} />
    </button>
  );
};

export default RightButton;
