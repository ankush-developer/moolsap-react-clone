// src/modules/navbar/components/MobileMenu.jsx

import { menuItems } from "../constants/menuData.js";
import { IoChevronDownOutline } from "react-icons/io5";

function MobileMenu() {
  return (
    <div className="mobile-menu">
      {menuItems.map((item) => (
        <div key={item.label} className="menu-item">
          <span>{item.label}</span>

          {item.hasDropdown && (
            <IoChevronDownOutline />
          )}
        </div>
      ))}
    </div>
  );
}

export default MobileMenu;