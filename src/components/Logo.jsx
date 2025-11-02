import React from "react";
import { Link } from "react-router";

const Logo = () => {
  return (
    <>
      <Link to={"/"}>
        <img src="/Logo/logo.png" alt="logo" className="h-12" />
      </Link>
    </>
  );
};

export default Logo;
