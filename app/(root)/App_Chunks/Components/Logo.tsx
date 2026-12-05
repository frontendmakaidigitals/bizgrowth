import React from "react";
import Link from "next/link";
const Logo = ({ className }: { className?: string }) => {
  return (
    <Link href={"/"} className="py-2" aria-label="Biz Growth Consultancy home">
      <div className={`h-[28px] xl:h-[37px] ${className}`}>
        <img
          className="w-auto h-full"
          src={"/PrimaryLogo/Logo.png"}
          alt="Biz Growth Consultancy"
        />
      </div>
    </Link>
  );
};

export default Logo;
