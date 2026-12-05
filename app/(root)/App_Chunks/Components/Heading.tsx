import React, { ReactNode } from "react";

interface HeadingProps {
  children: ReactNode;
  className?: string;
  // Section headings default to h2; pass as="h1" only for a page's main title.
  as?: "h1" | "h2" | "h3";
}
const Heading = ({ children, className, as: Tag = "h2" }: HeadingProps) => {
  return (
    <Tag
      className={` ${className} text-3xl w-full text-center lg:text-start lg:text-4xl font-semibold font-Satoshi`}
    >
      {children}
    </Tag>
  );
};

export default Heading;
