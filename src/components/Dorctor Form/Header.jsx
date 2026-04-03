import React from "react";
import headerImg from "../../assets/drHeader.svg";

const Header = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-[180px] z-50">
      <img
        src={headerImg}
        alt="header"
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default Header;