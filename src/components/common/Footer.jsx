import React from "react";
import Logo from "../Logo";
import { Link } from "react-router";
import { Instagram } from "lucide-react";

const Footer = () => {
  return (
    <>
      <footer className="footer sm:footer-horizontal py-10 px-0">
        <aside>
          <Logo />
        </aside>
        <nav className="grid grid-flow-col items-center gap-4 md:place-self-center md:justify-self-center">
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
          <a className="link link-hover">Press kit</a>
        </nav>
        <nav className="grid grid-flow-col gap-4 md:place-self-center md:justify-self-end">
            <Link>
              <Instagram />
            </Link>
            <Link>
              <Instagram />
            </Link>
            <Link>
              <Instagram />
            </Link>
        </nav>
      </footer>
      <footer className="footer sm:footer-horizontal footer-center bg-base-100 border-t border-t-black/20 text-base-content pt-4 pb-10">
        <aside>
          <p>
            © {new Date().getFullYear()} Desh Journey. All rights reserved.
          </p>
        </aside>
      </footer>
    </>
  );
};

export default Footer;
