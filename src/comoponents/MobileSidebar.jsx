import { X } from "lucide-react";

const MobileSidebar = ({ open, setOpen, navItems }) => {
  return (
    <div
      className={`flex flex-col gap-5 py-6 md:hidden fixed top-0 left-0 h-screen w-64 bg-black/60 backdrop-blur-xl shadow-xl transform transition-transform duration-1000 ease-[cubic-bezier(0.68,-0.55,0.27,1.55)] ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between px-6 border-b border-white/10">
        <h1 className="text-white text-xl font-semibold tracking-wide">
          Menu
        </h1>
        <button className="text-white" onClick={() => setOpen(false)}>
          <X size={28} />
        </button>
      </div>

      <ul className="flex flex-col gap-5 p-6">
        {navItems.map((item, index) => (
          <li key={index}>
            <a className="block text-white/80 hover:text-white text-lg transition-all duration-300 cursor-pointer">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MobileSidebar;
