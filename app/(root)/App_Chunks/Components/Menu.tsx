// src/components/Menu.tsx
import React from "react";
import { IoChevronDown } from "react-icons/io5";
import { Menus } from "./Menus";
import Link from "next/link";

// Dropdown panels are always rendered in the server HTML (hidden with CSS
// until hover/focus) so crawlers can see and follow every service link.
const Menu = () => {
  return (
    <nav
      aria-label="Main"
      className="hidden lg:flex  justify-center items-center font-Satoshi tracking-tight gap-2"
    >
      {Menus.map((menu, index) =>
        !menu.dropdown ? (
          <Link
            key={index}
            href={menu.href.toLowerCase()}
            className="px-3 py-1  text-[#12250a] hover:bg-[#dcedc8] font-semibold text-[.9rem] xl:text-[.94rem] xxl:text-md transition-all duration-300 rounded-md"
          >
            {menu.name}
          </Link>
        ) : (
          <div key={index} className="group relative">
            <button
              type="button"
              aria-haspopup="true"
              className="px-3 py-1 text-[.9rem] xl:text-[.94rem] xxl:text-[1.03rem] text-[#12250a] hover:bg-[#dcedc8] font-semibold cursor-default transition-all duration-300  flex items-center rounded-md gap-1"
            >
              {menu.name}{" "}
              <IoChevronDown className="mt-0 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
            </button>

            <div
              className={`absolute flex flex-col top-10 ${index !== 3 && "-left-full"} z-30 bg-[#c5e1a5]
    ${index === 3 ? "max-w-5xl" : index === 2 ? "w-[900px]" : "w-[600px]"}
    shadow-xl rounded-sm p-6
    invisible opacity-0 -translate-y-5 pointer-events-none transition-all duration-300
    group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto
    group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:pointer-events-auto`}
            >
              {index !== 3 ? (
                <div
                  className={`grid  ${index == 2 ? "grid-cols-4" : "grid-cols-3"} gap-5`}
                >
                  {menu.points?.map((point: any, pointIndex) => (
                    <div key={pointIndex}>
                      <p className="text-[.9rem] xl:text-[.94rem] xxl:text-[1.03rem] text-[#1e3d11] font-semibold">
                        {point.title}
                      </p>
                      <ul>
                        {point.points.map((item: any, itemIndex: number) => (
                          <li
                            key={itemIndex}
                            className="mt-2 flex text-[#12250a] items-center gap-2"
                          >
                            <Link
                              className="hover:underline"
                              href={`/${menu.route!.toLowerCase()}/${point.route.toLowerCase()}/${item.route.toLowerCase()}`}
                            >
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  {index == 2 && (
                    <div className="w-full h-full bg-slate-200">
                      <img
                        className="w-full h-full object-cover"
                        src={"/media/menu.jpg"}
                        alt=""
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <ul>
                  {menu.points?.map((point: any, pointIndex) => (
                    <li
                      key={pointIndex}
                      className="mt-2 font-medium text-[#12250a] flex items-start gap-2"
                    >
                      <Link
                        className="hover:underline"
                        href={`/${menu.route}/${encodeURIComponent(point.route.toLowerCase())}`}
                      >
                        {point.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ),
      )}
    </nav>
  );
};

export default Menu;
