import { UserStar } from "lucide-react";
import { Eye } from "lucide-react";
import { ChevronsRight } from "lucide-react";

const OverlayContent = ({ user }) => {
  return (
    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-between p-5">
      <h2 className="text-white text-2xl font-semibold drop-shadow-lg">
        <p className="text-[14px] font-normal flex items-end gap-1 ">
          Author. <UserStar strokeWidth={0.9} />
        </p>
        {user.author}
      </h2>

      <div className="flex items-center justify-between">
        {/* Views Button */}
        <button
          onClick={() => window.open(user.url, "_blank")}
          className="
        flex items-center gap-2
        text-white/90 text-sm
        bg-white/20 backdrop-blur-md 
        px-4 py-2 rounded-xl 
        shadow-md hover:bg-white/30 
        hover:scale-105 active:scale-95
        transition-all duration-300 cursor-pointer
      "
        >
          <Eye size={15} /> {user.width}K
        </button>

        {/* View Image Button */}
        <button
          onClick={() => window.open(user.url, "_blank")}
          className="
          flex items-center justify-center
          text-white bg-white/20 
          backdrop-blur-md p-2 rounded-xl 
          shadow-md hover:bg-white/30 
          hover:scale-110 active:scale-95
          transition-all duration-300 cursor-pointer
        "
        >
          <ChevronsRight strokeWidth={1.25} />
        </button>
      </div>
    </div>
  );
};

export default OverlayContent;
