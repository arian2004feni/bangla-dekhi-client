import React, { useEffect, useState } from "react";
import Logo from "../Logo";
import { Link } from "react-router";

const Navbar = () => {
  const [isHero, setIsHero] = useState(true); // true when at hero section
  const [showNav, setShowNav] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);

  // Detect hero section in viewport
  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById("hero");
      if (hero) {
        const heroBottom = hero.getBoundingClientRect().bottom;
        setIsHero(heroBottom > 0); // if bottom > 0, we're on hero
      }

      // Hide/show navbar on scroll
      const currentScroll = window.scrollY;
      if (currentScroll - lastScroll > 20) {
        setShowNav(false); // scrolled down
      } else if (lastScroll - currentScroll > 20) {
        setShowNav(true); // scrolled up
      }
      setLastScroll(currentScroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  const links = (
    <>
      <li>
        <Link>About</Link>
      </li>
      <li>
        <Link>Tours</Link>
      </li>
      <li>
        <Link>Destinations</Link>
      </li>
    </>
  );
  return (
    <div
      className={`
        navbar px-0 fixed z-50 transition-all duration-300
        ${isHero ? "bg-transparent text-white" : "bg-white shadow-md"}
        ${showNav ? "translate-y-0" : "-translate-y-full"}
      `}
    >
      <div className="navbar-start gap-6">
        <Logo />
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 text-base">{links}</ul>
      </div>
      <div className="navbar-end gap-2">
        <div className="btn btn-primary">Login</div>
        <div className="btn btn-secondary">Signup</div>
      </div>
    </div>
  );
};

export default Navbar;
