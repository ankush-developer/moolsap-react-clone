// src/modules/navbar/components/Navbar.jsx

import { useState } from "react";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import MobileMenu from "./MobileMenu";
import "../styles/navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="navbar">

        <div className="logo">
          MOOLSAP
        </div>

        <div className="navbar-actions">

          <button className="contact-btn">
            Contact Us
          </button>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <IoClose /> : <HiOutlineMenuAlt3 />}
          </button>

        </div>

      </header>

      {menuOpen && <MobileMenu />}
    </>
  );
}

export default Navbar;