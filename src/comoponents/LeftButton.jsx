import { ChevronsLeft } from "lucide-react";

const LeftButton = ({ index, onClick }) => {
  const isDisabled = index === 1;

  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className={`p-3 rounded-xl transition-all duration-300 flex items-center justify-center
        ${
          isDisabled
            ? "bg-gray-300 text-gray-400 cursor-not-allowed scale-95"
            : "bg-black/20 hover:bg-black/30 text-gray-800 hover:scale-110 active:scale-95 cursor-pointer"
        }
      `}
    >
      <ChevronsLeft strokeWidth={1.5} />
    </button>
  );
};

export default LeftButton;
