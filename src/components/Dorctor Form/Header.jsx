import React from "react";
import headerImg from "../../assets/drHeader.svg"; // path check kar lena

const Header = () => {
  return (
    <div className="w-full h-[180px]">
      <img
        src={headerImg}
        alt="header"
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default Header;