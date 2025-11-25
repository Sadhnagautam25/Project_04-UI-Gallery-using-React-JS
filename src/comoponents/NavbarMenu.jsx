const NavbarMenu = ({ navItems }) => {
  return (
    <ul className="hidden md:flex items-center gap-10">
      {navItems.map((item, index) => (
        <li key={index}>
          <a className="text-white/80 hover:text-white transition-all duration-300 text-lg cursor-pointer">
            {item}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default NavbarMenu;
