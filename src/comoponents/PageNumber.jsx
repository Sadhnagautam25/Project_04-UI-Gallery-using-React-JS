const PageNumber = ({ index }) => {
  return (
    <p
      className="
        px-6 py-2 rounded-xl
        bg-white/70
        backdrop-blur-md
        border border-gray-300
        text-gray-700 font-semibold tracking-wide
        shadow-[0_4px_15px_rgba(0,0,0,0.1)]
        hover:bg-white
        hover:border-gray-400
        hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)]
        hover:scale-105
        transition-all duration-300
      "
    >
      Page No. {index}
    </p>
  );
};

export default PageNumber;
