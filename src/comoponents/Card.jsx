import OverlayContent from "./overlayContent";
import Images from "./Images";

const Card = ({ user, idx }) => {
  return (
    <div
      key={idx}
      className="relative group w-80 h-100 bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden shadow-[0_4px_14px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-all duration-500 cursor-pointer"
    >
      <Images user={user} />

      {/* Overlay */}
      <OverlayContent user={user} />
    </div>
  );
};

export default Card;
