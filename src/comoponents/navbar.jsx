import { useState } from "react";
import { Menu, X } from "lucide-react";
import NavbarLogo from "./NavbarLogo";
import NavbarMenu from "./NavbarMenu";
import MobileSidebar from "./MobileSidebar";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = ["Home", "Projects", "UI Kits", "Contact"];

  return (
    <nav className="w-full fixed top-0 z-50 bg-black/30 backdrop-blur-lg border-b border-white/10 shadow-[0_4px_10px_rgba(0,0,0,0.2)]">
      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-6">
        {/* Logo */}
        <NavbarLogo />

        {/* Desktop Menu */}
        <NavbarMenu navItems={navItems} />

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Sidebar */}
      <MobileSidebar open={open} setOpen={setOpen} navItems={navItems} />
    </nav>
  );
}
